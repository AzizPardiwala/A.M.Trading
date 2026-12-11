import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";
import { requireCsrf, getCsrfToken, requireAdminUser } from "@/lib/auth";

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
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = Math.min(parseInt(searchParams.get("limit") || "20", 10), 100);
    const offset = (page - 1) * limit;
    const category = searchParams.get("category");
    const brand = searchParams.get("brand");
    const active = searchParams.get("active");
    const featured = searchParams.get("featured");
    const search = searchParams.get("search");
    const sort = searchParams.get("sort") || "featured";

    let query = `
      SELECT
        p.id, p.name, p.slug, p.short_description, p.packaging_info,
        p.featured, p.active, p.sort_order, (SELECT r2_key FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS primary_image, (SELECT alt_text FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS image_alt,
        p.brand_id, p.category_id,
        b.name as brand_name, b.slug as brand_slug,
        c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.active = 1
    `;

    const params: (string | number)[] = [];

    if (category) {
      query += " AND c.slug = ?";
      params.push(category);
    }

    if (brand) {
      query += " AND b.slug = ?";
      params.push(brand);
    }

    if (active === "true") {
      query += " AND p.active = 1";
    } else if (active === "false") {
      query += " AND p.active = 0";
    }

    if (featured === "true") {
      query += " AND p.featured = 1";
    } else if (featured === "false") {
      query += " AND p.featured = 0";
    }

    if (search) {
      query += " AND (p.name LIKE ? OR p.description LIKE ? OR b.name LIKE ? OR c.name LIKE ?)";
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }

    // Sorting
    switch (sort) {
      case "name-asc":
        query += " ORDER BY p.name ASC";
        break;
      case "name-desc":
        query += " ORDER BY p.name DESC";
        break;
      case "newest":
        query += " ORDER BY p.created_at DESC";
        break;
      case "featured":
      default:
        query += " ORDER BY p.featured DESC, p.sort_order ASC, p.name ASC";
        break;
    }

    query += " LIMIT ? OFFSET ?";
    params.push(limit, (page - 1) * limit);

    const products = await DB.prepare(query).bind(...params).all();

    // Get total count for pagination
    let countQuery = `
      SELECT COUNT(*) as total
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.active = 1
    `;
    const countParams: (string | number)[] = [];

    if (category) {
      countQuery += " AND c.slug = ?";
      countParams.push(category);
    }
    if (brand) {
      countQuery += " AND b.slug = ?";
      countParams.push(brand);
    }
    if (search) {
      countQuery += " AND (p.name LIKE ? OR p.description LIKE ? OR b.name LIKE ? OR c.name LIKE ?)";
      countParams.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }

    const countResult = await DB.prepare(countQuery).bind(...countParams).first<{ total: number }>();
    const total = countResult?.total || 0;

    return NextResponse.json({
      success: true,
      data: products.results || [],
      pagination: {
        page: page,
        limit: limit,
        total: total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Products API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminUser();
    // CSRF protection for state-changing operations
    await requireCsrf(request);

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
    if (!name || !slug || !brand_id || !category_id || !description) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if slug already exists
    const existing = await DB.prepare("SELECT id FROM products WHERE slug = ?").bind(slug).first();
    if (existing) {
      return NextResponse.json(
        { success: false, error: "A product with this slug already exists" },
        { status: 409 }
      );
    }

    // Verify brand and category exist
    const brand = await DB.prepare("SELECT id FROM brands WHERE id = ? AND active = 1").bind(brand_id).first();
    if (!brand) {
      return NextResponse.json(
        { success: false, error: "Invalid brand" },
        { status: 400 }
      );
    }

    const category = await DB.prepare("SELECT id FROM categories WHERE id = ? AND active = 1").bind(category_id).first();
    if (!category) {
      return NextResponse.json(
        { success: false, error: "Invalid category" },
        { status: 400 }
      );
    }

    const result = await DB.prepare(
      `INSERT INTO products (name, slug, brand_id, category_id, description, short_description, packaging_info, specifications, featured, active, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      name, slug, brand_id, category_id, description, short_description, packaging_info, specifications,
      featured ? 1 : 0, active ? 1 : 0, sort_order
    ).run();

    return NextResponse.json({
      success: true,
      data: { id: result.meta.last_row_id },
    });
  } catch (error) {
    console.error("Create product error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create product" },
      { status: 500 }
    );
  }
}