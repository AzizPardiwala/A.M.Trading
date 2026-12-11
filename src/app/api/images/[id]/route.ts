import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;
    const R2 = context?.env?.R2_BUCKET;

    if (!DB || !R2) {
      return NextResponse.json(
        { success: false, error: "Storage not configured" },
        { status: 503 }
      );
    }

    // Get image metadata with product visibility check
    const image = await DB.prepare(
      `SELECT pi.id, pi.r2_key, pi.alt_text, pi.mime_type,
              pi.variant_thumb_key, pi.variant_medium_key, pi.variant_large_key,
              p.active as product_active
       FROM product_images pi
       JOIN products p ON pi.product_id = p.id
       WHERE pi.id = ? AND p.active = 1`
    ).bind(id).first<{
      id: string;
      r2_key: string;
      alt_text: string;
      mime_type: string | null;
      variant_thumb_key: string | null;
      variant_medium_key: string | null;
      variant_large_key: string | null;
      product_active: number;
    }>();

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Image not found" },
        { status: 404 }
      );
    }

    // Get variant from query param
    const { searchParams } = new URL(request.url);
    const variant = searchParams.get("variant") || "original";

    let r2Key = image.r2_key;
    let contentType = image.mime_type || "image/jpeg";

    if (variant === "thumb" && image.variant_thumb_key) {
      r2Key = image.variant_thumb_key;
      contentType = "image/webp";
    } else if (variant === "medium" && image.variant_medium_key) {
      r2Key = image.variant_medium_key;
      contentType = "image/webp";
    } else if (variant === "large" && image.variant_large_key) {
      r2Key = image.variant_large_key;
      contentType = "image/webp";
    }

    // Fetch from R2
    const object = await R2.get(r2Key);
    if (!object) {
      return NextResponse.json(
        { success: false, error: "Image not found" },
        { status: 404 }
      );
    }

    const body = object.body as unknown as ReadableStream<Uint8Array>;
    return new NextResponse(body, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "ETag": `"${image.id}-${variant}"`,
      },
    });
  } catch (error) {
    console.error("Public image delivery error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch image" },
      { status: 500 }
    );
  }
}