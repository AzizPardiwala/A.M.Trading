import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { requireCsrf, requireAdminUser } from "@/lib/auth";
import {
  detectImageFormat,
  extForFormat,
  generateAndUploadVariants,
  mimeForFormat,
} from "@/lib/image-processing";

type ImageRow = {
  id: string;
  product_id: string;
  r2_key: string;
  is_primary: number;
  variant_thumb_key: string | null;
  variant_medium_key: string | null;
  variant_large_key: string | null;
};

const IMAGE_COLUMNS =
  "id, product_id, r2_key, is_primary, variant_thumb_key, variant_medium_key, variant_large_key";

async function deleteImageObjects(
  r2: { delete(key: string): Promise<unknown> },
  row: Pick<ImageRow, "r2_key" | "variant_thumb_key" | "variant_medium_key" | "variant_large_key">
) {
  const keys = [row.r2_key, row.variant_thumb_key, row.variant_medium_key, row.variant_large_key].filter(
    (k): k is string => Boolean(k)
  );
  for (const key of keys) {
    try {
      await r2.delete(key);
    } catch (e) {
      console.error(`Failed to delete R2 object ${key}:`, e);
    }
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminUser();
    const resolvedParams = await params;
    const { id } = resolvedParams;
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      return NextResponse.json(
        { success: false, error: "Database not available" },
        { status: 503 }
      );
    }

    const image = await DB.prepare(
      `SELECT pi.*, p.name as product_name
       FROM product_images pi
       JOIN products p ON pi.product_id = p.id
       WHERE pi.id = ?`
    ).bind(id).first();

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Image not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: image,
    });
  } catch (error) {
    console.error("Image fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch image" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params: paramsPromise }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminUser();
    await requireCsrf(request);

    const { id } = await paramsPromise;
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      return NextResponse.json(
        { success: false, error: "Database not available" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { isPrimary, altText, sortOrder } = body;

    // Get current image
    const image = await DB.prepare(
      `SELECT id, product_id, is_primary FROM product_images WHERE id = ?`
    ).bind(id).first<{ id: string; product_id: string; is_primary: number }>();

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Image not found" },
        { status: 404 }
      );
    }

    // If setting as primary, unset existing primary for this product
    if (isPrimary === true) {
      await DB.prepare(
        `UPDATE product_images SET is_primary = 0 WHERE product_id = ?`
      ).bind(image.product_id).run();
    }

    // Build update query
    const updates: string[] = [];
    const params: (string | number | boolean)[] = [];

    if (isPrimary !== undefined) {
      updates.push("is_primary = ?");
      params.push(isPrimary ? 1 : 0);
    }
    if (altText !== undefined) {
      updates.push("alt_text = ?");
      params.push(altText);
    }
    if (sortOrder !== undefined) {
      updates.push("sort_order = ?");
      params.push(sortOrder);
    }

    if (updates.length === 0) {
      return NextResponse.json(
        { success: false, error: "No fields to update" },
        { status: 400 }
      );
    }

    params.push(id);
    await DB.prepare(`UPDATE product_images SET ${updates.join(", ")} WHERE id = ?`).bind(...params).run();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Image update error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update image" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params: paramsPromise }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminUser();
    await requireCsrf(request);

    const { id } = await paramsPromise;
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;
    const R2 = context?.env?.R2_BUCKET;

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
    const altText = formData.get("altText") as string | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      );
    }

    // Get existing image record (including variant keys for cleanup)
    const image = await DB.prepare(
      `SELECT ${IMAGE_COLUMNS} FROM product_images WHERE id = ?`
    ).bind(id).first<ImageRow>();

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Image not found" },
        { status: 404 }
      );
    }

    // Validate file
    const fileBuffer = await file.arrayBuffer();
    if (fileBuffer.byteLength > 5 * 1024 * 1024 || fileBuffer.byteLength === 0) {
      return NextResponse.json(
        { success: false, error: "Invalid file size" },
        { status: 400 }
      );
    }

    const format = detectImageFormat(new Uint8Array(fileBuffer));
    if (!["jpeg", "png", "webp"].includes(format)) {
      return NextResponse.json(
        { success: false, error: "Invalid image format" },
        { status: 400 }
      );
    }

    const mimeType = mimeForFormat(format);
    const IMAGES = (context?.env as { IMAGES?: unknown })?.IMAGES;

    // Generate new key (detected format only, never file name)
    const newKey = `products/${image.product_id}/${crypto.randomUUID()}.${extForFormat(format)}`;

    // Upload new file to R2
    await R2.put(newKey, fileBuffer, {
      httpMetadata: {
        contentType: mimeType,
        contentDisposition: `inline; filename="${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}"`,
      },
    });

    // Regenerate variants for the new image
    const baseKey = newKey.slice(0, newKey.lastIndexOf("."));
    let variants: Awaited<ReturnType<typeof generateAndUploadVariants>> = [];
    try {
      variants = await generateAndUploadVariants(
        fileBuffer,
        baseKey,
        R2,
        IMAGES as Parameters<typeof generateAndUploadVariants>[3]
      );
    } catch (variantError) {
      console.error("Variant regeneration failed (original kept):", variantError);
    }
    const byName = Object.fromEntries(variants.map((v) => [v.name, v]));

    // Update database record first, then remove old objects (safe ordering:
    // a crash after DB update leaves only orphaned old objects, never a
    // dangling reference to a deleted key)
    await DB.prepare(
      `UPDATE product_images SET
        r2_key = ?, alt_text = ?, mime_type = ?, file_size = ?,
        variant_thumb_key = ?, variant_thumb_width = ?, variant_thumb_height = ?,
        variant_medium_key = ?, variant_medium_width = ?, variant_medium_height = ?,
        variant_large_key = ?, variant_large_width = ?, variant_large_height = ?
       WHERE id = ?`
    ).bind(
      newKey, altText || file.name, mimeType, fileBuffer.byteLength,
      byName.thumb?.key ?? null, byName.thumb?.width ?? null, byName.thumb?.height ?? null,
      byName.medium?.key ?? null, byName.medium?.width ?? null, byName.medium?.height ?? null,
      byName.large?.key ?? null, byName.large?.width ?? null, byName.large?.height ?? null,
      id
    ).run();

    // Delete old original + variants
    await deleteImageObjects(R2, image);

    return NextResponse.json({
      success: true,
      data: {
        id,
        productId: image.product_id,
        r2Key: newKey,
        altText: altText || file.name,
        url: `/api/images/${id}?variant=original`,
        format,
        size: fileBuffer.byteLength,
        variants: variants.map((v) => ({ name: v.name, key: v.key, width: v.width, height: v.height, size: v.size })),
      },
    });
  } catch (error) {
    console.error("Image replace error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to replace image" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params: paramsPromise }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminUser();
    await requireCsrf(request);

    const { id } = await paramsPromise;
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;
    const R2 = context?.env?.R2_BUCKET;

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

    // Get image record to get R2 keys and product
    const image = await DB.prepare(
      `SELECT ${IMAGE_COLUMNS} FROM product_images WHERE id = ?`
    ).bind(id).first<ImageRow>();

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Image not found" },
        { status: 404 }
      );
    }

    // Delete metadata first, then objects (idempotent: missing row or
    // already-deleted objects are safe on repeat calls)
    await DB.prepare(`DELETE FROM product_images WHERE id = ?`).bind(id).run();
    await deleteImageObjects(R2, image);

    // If deleted image was primary, promote next image as primary
    if (image.is_primary) {
      const nextImage = await DB.prepare(
        `SELECT id FROM product_images WHERE product_id = ? ORDER BY sort_order ASC LIMIT 1`
      ).bind(image.product_id).first<{ id: string }>();
      if (nextImage) {
        await DB.prepare(`UPDATE product_images SET is_primary = 1 WHERE id = ?`).bind(nextImage.id).run();
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Image deletion error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete image" },
      { status: 500 }
    );
  }
}