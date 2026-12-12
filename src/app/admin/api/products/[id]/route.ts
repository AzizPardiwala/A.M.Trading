import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { requireCsrf, requireAdminUser } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminUser();
    const { id } = await params;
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
        p.id, p.name, p.slug, p.short_description, p.description, p.packaging_info,
        p.specifications, p.featured, p.active, p.sort_order,
        (SELECT r2_key FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS primary_image, (SELECT alt_text FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS image_alt,
        p.brand_id, p.category_id,
        b.name as brand_name, b.slug as brand_slug,
        c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?`
    ).bind(id).first();

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    // Get images
    const images = await DB.prepare(
      `SELECT id, r2_key, alt_text, is_primary, sort_order, width, height
       FROM product_images
       WHERE product_id = ?
       ORDER BY is_primary DESC, sort_order ASC`
    ).bind(id).all();

    return NextResponse.json({
      success: true,
      data: { ...product, images: images.results || [] },
    });
  } catch (error) {
    console.error("Product detail API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch product" },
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

    const resolvedParams = await paramsPromise;
    const { id } = resolvedParams;
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      return NextResponse.json(
        { success: false, error: "Database not available" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const {
      name,
      slug,
      brand_id,
      category_id,
      description,
      short_description,
      packaging_info,
      specifications,
      featured = false,
      active = true,
      sort_order = 0,
    } = body;

    // Validation
    if (!name || !slug) {
      return NextResponse.json(
        { success: false, error: "Name and slug are required" },
        { status: 400 }
      );
    }

    // Check if product exists
    const existing = await DB.prepare("SELECT id FROM products WHERE id = ?").bind(id).first();
    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    // Slug hardening (F21): only URL-safe slugs; prevents stored breakout payloads.
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 80) {
      return NextResponse.json(
        { success: false, error: "Invalid slug format" },
        { status: 400 }
      );
    }

    // Check if slug already exists for another product
    if (slug) {
      const existing = await DB.prepare("SELECT id FROM products WHERE slug = ? AND id != ?")
        .bind(slug, id).first();
      if (existing) {
        return NextResponse.json(
          { success: false, error: "A product with this slug already exists" },
          { status: 409 }
        );
      }
    }

    // Verify brand and category exist
    if (brand_id) {
      const brand = await DB.prepare("SELECT id FROM brands WHERE id = ? AND active = 1").bind(brand_id).first();
      if (!brand) {
        return NextResponse.json(
          { success: false, error: "Invalid brand" },
          { status: 400 }
        );
      }
    }

    if (category_id) {
      const category = await DB.prepare("SELECT id FROM categories WHERE id = ? AND active = 1").bind(category_id).first();
      if (!category) {
        return NextResponse.json(
          { success: false, error: "Invalid category" },
          { status: 400 }
        );
      }
    }

    // Build update query dynamically
    const queryParts: string[] = [];
    const params: (string | number | boolean)[] = [];

    const fields = {
      name, slug, brand_id, category_id, description,
      short_description, packaging_info, specifications,
      featured, active, sort_order
    };

    Object.entries(fields).forEach(([key, value]) => {
      if (value !== undefined) {
        const column = key.replace(/([A-Z])/g, '_$1').toLowerCase();
        queryParts.push(`${column} = ?`);
        params.push(value);
      }
    });

    if (queryParts.length === 0) {
      return NextResponse.json(
        { success: false, error: "No fields to update" },
        { status: 400 }
      );
    }

    let query = queryParts.join(", ");
    query += ` WHERE id = ?`;
    params.push(id);

    await DB.prepare(query).bind(...params).run();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update product error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminUser();
    await requireCsrf(request);

    const { id } = await params;
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      return NextResponse.json(
        { success: false, error: "Database not available" },
        { status: 503 }
      );
    }

    // Check if product exists
    const product = await DB.prepare("SELECT id FROM products WHERE id = ?").bind(id).first();
    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    // Soft delete - set active = 0
    await DB.prepare("UPDATE products SET active = 0 WHERE id = ?").bind(id).run();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete product error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete product" },
      { status: 500 }
    );
  }
}