import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { requireCsrf, requireAdminUser } from "@/lib/auth";
import {
  detectImageFormat,
  extForFormat,
  generateAndUploadVariants,
  mimeForFormat,
  uploadImageToR2,
} from "@/lib/image-processing";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

function authErrorResponse(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  if (/Authentication required|CSRF validation failed/i.test(message)) {
    return NextResponse.json(
      { success: false, error: message },
      { status: /CSRF/i.test(message) ? 403 : 401 }
    );
  }
  return null;
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminUser();
    await requireCsrf(request);

    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;
    const R2 = context?.env?.R2_BUCKET;
    const IMAGES = (context?.env as { IMAGES?: unknown })?.IMAGES;

    if (!DB) {
      return NextResponse.json(
        { success: false, error: "Database not available" },
        { status: 503 }
      );
    }

    if (!R2) {
      return NextResponse.json(
        { success: false, error: "Storage not configured" },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const productId = formData.get("productId") as string | null;
    const altText = formData.get("altText") as string | null;
    const isPrimaryStr = formData.get("isPrimary") as string | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      );
    }

    if (!productId) {
      return NextResponse.json(
        { success: false, error: "Product ID is required" },
        { status: 400 }
      );
    }

    // Validate product exists
    const product = await DB.prepare(
      "SELECT id FROM products WHERE id = ?"
    ).bind(productId).first();
    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    // Validate file size
    const fileBuffer = await file.arrayBuffer();
    if (fileBuffer.byteLength > MAX_SIZE) {
      return NextResponse.json(
        { success: false, error: "File size exceeds 5MB limit" },
        { status: 400 }
      );
    }

    if (fileBuffer.byteLength === 0) {
      return NextResponse.json(
        { success: false, error: "Empty file" },
        { status: 400 }
      );
    }

    // Validate image format by magic bytes
    const bytes = new Uint8Array(fileBuffer);
    const format = detectImageFormat(bytes);
    const validFormats = ["jpeg", "png", "webp"];
    if (!validFormats.includes(format)) {
      return NextResponse.json(
        { success: false, error: "Only JPEG, PNG, or WebP images are accepted. SVG uploads are rejected." },
        { status: 400 }
      );
    }

    const mimeType = mimeForFormat(format);
    // Generate unique object key using detected format (never trust file name)
    const objectKey = `products/${productId}/${crypto.randomUUID()}.${extForFormat(format)}`;

    // Upload original to R2
    await uploadImageToR2(fileBuffer, objectKey, R2, mimeType);

    // Generate variants via Cloudflare Images (DEC-016). Only generated
    // variants are recorded; failures leave variant columns null and the
    // upload still succeeds with the original.
    const baseKey = objectKey.slice(0, objectKey.lastIndexOf("."));
    let variants: Awaited<ReturnType<typeof generateAndUploadVariants>> = [];
    try {
      variants = await generateAndUploadVariants(
        fileBuffer,
        baseKey,
        R2,
        IMAGES as Parameters<typeof generateAndUploadVariants>[3]
      );
    } catch (variantError) {
      console.error("Variant generation failed (original kept):", variantError);
    }
    const byName = Object.fromEntries(variants.map((v) => [v.name, v]));

    // Determine if this should be primary image
    const isPrimary = isPrimaryStr === "true";

    // If setting as primary, unset any existing primary
    if (isPrimary) {
      await DB.prepare(
        `UPDATE product_images SET is_primary = 0 WHERE product_id = ?`
      ).bind(productId).run();
    }

    // Get next sort order
    const maxSort = await DB.prepare(
      `SELECT COALESCE(MAX(sort_order), 0) as max_sort FROM product_images WHERE product_id = ?`
    ).bind(productId).first<{ max_sort: number }>();

    // Insert image record with variant columns (null for variants not generated)
    const imageId = crypto.randomUUID();
    await DB.prepare(
      `INSERT INTO product_images (
        id, product_id, r2_key, alt_text, is_primary, sort_order, mime_type, file_size,
        variant_thumb_key, variant_thumb_width, variant_thumb_height,
        variant_medium_key, variant_medium_width, variant_medium_height,
        variant_large_key, variant_large_width, variant_large_height
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      imageId,
      productId,
      objectKey,
      altText || file.name,
      isPrimary ? 1 : 0,
      (maxSort?.max_sort || 0) + 1,
      mimeType,
      fileBuffer.byteLength,
      byName.thumb?.key ?? null, byName.thumb?.width ?? null, byName.thumb?.height ?? null,
      byName.medium?.key ?? null, byName.medium?.width ?? null, byName.medium?.height ?? null,
      byName.large?.key ?? null, byName.large?.width ?? null, byName.large?.height ?? null
    ).run();

    return NextResponse.json({
      success: true,
      data: {
        id: imageId,
        productId,
        r2Key: objectKey,
        altText: altText || file.name,
        isPrimary: !!isPrimary,
        sortOrder: (maxSort?.max_sort || 0) + 1,
        url: `/api/images/${imageId}?variant=original`,
        format,
        size: fileBuffer.byteLength,
        variants: variants.map((v) => ({ name: v.name, key: v.key, width: v.width, height: v.height, size: v.size })),
      },
    });
  } catch (error) {
    const authErr = authErrorResponse(error);
    if (authErr) return authErr;
    console.error("Image upload error:", error, error instanceof Error ? error.message : String(error));
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to upload image" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    await requireAdminUser();
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      return NextResponse.json(
        { success: false, error: "Database not available" },
        { status: 503 }
      );
    }

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");

    let query = `
      SELECT pi.id, pi.product_id, pi.r2_key, pi.alt_text, pi.is_primary, pi.sort_order,
             pi.width, pi.height, pi.mime_type, pi.file_size, pi.created_at,
             pi.variant_thumb_key, pi.variant_thumb_width, pi.variant_thumb_height,
             pi.variant_medium_key, pi.variant_medium_width, pi.variant_medium_height,
             pi.variant_large_key, pi.variant_large_width, pi.variant_large_height,
             p.name as product_name
      FROM product_images pi
      JOIN products p ON pi.product_id = p.id
    `;
    const params: (string | number)[] = [];

    if (productId) {
      query += ` WHERE pi.product_id = ?`;
      params.push(productId);
    }

    query += ` ORDER BY pi.is_primary DESC, pi.sort_order ASC, pi.created_at DESC`;

    const result = await DB.prepare(query).bind(...params).all();

    return NextResponse.json({
      success: true,
      data: result.results || [],
    });
  } catch (error) {
    console.error("Image list error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to list images" },
      { status: 500 }
    );
  }
}