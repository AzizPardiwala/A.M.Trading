import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      return NextResponse.json(
        { success: false, error: "Database not available" },
        { status: 503 }
      );
    }

    const product = await DB.prepare(
      `SELECT
        p.id, p.name, p.short_description, p.description, p.packaging_info,
        p.specifications, p.featured, p.active, p.sort_order,
        (SELECT id FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS primary_image_id, (SELECT alt_text FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS image_alt,
        p.brand_id, p.category_id,
        b.name as brand_name, b.slug as brand_slug, b.logo_url as brand_logo, b.logo_url as brand_logo_alt,
        c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.slug = ? AND p.active = 1`
    ).bind(slug).first();

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    // Get product images
    const images = await DB.prepare(
      `SELECT id, r2_key, alt_text, is_primary, sort_order, width, height
       FROM product_images
       WHERE product_id = ?
       ORDER BY is_primary DESC, sort_order ASC`
    ).bind(product.id).all();

    // Get related products (same category, excluding current)
    const relatedProducts = await DB.prepare(
      `SELECT
        p.id, p.name, p.slug, p.short_description, p.brand_id, p.category_id,
        (SELECT id FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS primary_image_id, (SELECT alt_text FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS image_alt, p.featured, p.sort_order,
        b.name as brand_name, b.slug as brand_slug
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      WHERE p.category_id = ? AND p.active = 1 AND p.id != ?
      ORDER BY p.featured DESC, p.sort_order ASC
      LIMIT 4`
    ).bind(product.category_id, product.id).all();

    const mapPrimary = (row: Record<string, unknown>) => ({
      ...row,
      primary_image: row.primary_image_id ? `/api/images/${row.primary_image_id}` : null,
    });

    const productWithRelations = {
      ...mapPrimary(product),
      images: (images.results || []).map((img: Record<string, unknown>) => ({ ...img, url: `/api/images/${img.id}` })),
      relatedProducts: (relatedProducts.results || []).map(mapPrimary),
    };

    return NextResponse.json({
      success: true,
      data: productWithRelations,
    });
  } catch (error) {
    console.error("Product detail API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}