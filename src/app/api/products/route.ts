import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function GET(request: NextRequest) {
  try {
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
        p.featured, p.active, p.sort_order, (SELECT id FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS primary_image_id, (SELECT alt_text FROM product_images pi WHERE pi.product_id = p.id AND pi.is_primary = 1 ORDER BY pi.id LIMIT 1) AS image_alt,
        p.brand_id, p.category_id,
        b.name as brand_name, b.slug as brand_slug, b.logo_url as brand_logo, b.logo_url as brand_logo_alt,
        c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.active = 1
    `;

    const params: (string | number)[] = [];

    if (category) {
      // Use INNER JOIN for category filter to ensure the category exists
      // This avoids the LEFT JOIN + WHERE clause issue where c.slug is NULL
      query = query.replace("LEFT JOIN categories c ON p.category_id = c.id", "INNER JOIN categories c ON p.category_id = c.id");
      query += " AND c.slug = ?";
      params.push(category);
    }

    if (brand) {
      query += " AND b.slug = ?";
      params.push(brand);
    }

    if (featured === "true") {
      query += " AND p.featured = 1";
    } else if (featured === "false") {
      query += " AND p.featured = 0";
    }

    if (active === "true") {
      query += " AND p.active = 1";
    } else if (active === "false") {
      query += " AND p.active = 0";
    }

    if (search) {
      query += " AND (p.name LIKE ? OR p.description LIKE ? OR b.name LIKE ? OR c.name LIKE ?)";
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm, searchTerm);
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
    params.push(limit, offset);

    const result = await DB.prepare(query).bind(...params).all();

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
      countQuery = countQuery.replace("LEFT JOIN categories c ON p.category_id = c.id", "INNER JOIN categories c ON p.category_id = c.id");
      countQuery += " AND c.slug = ?";
      countParams.push(category);
    }
    if (brand) {
      countQuery += " AND b.slug = ?";
      countParams.push(brand);
    }
    if (featured === "true") {
      countQuery += " AND p.featured = ?";
      countParams.push(1);
    } else if (featured === "false") {
      countQuery += " AND p.featured = ?";
      countParams.push(0);
    }
    if (search) {
      countQuery += " AND (p.name LIKE ? OR p.description LIKE ? OR b.name LIKE ? OR c.name LIKE ?)";
      countParams.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (active === "true") {
      countQuery += " AND p.active = 1";
    } else if (active === "false") {
      countQuery += " AND p.active = 0";
    }

    const countResult = await DB.prepare(countQuery).bind(...countParams).first<{ total: number }>();
    const total = countResult?.total || 0;

    const mapped = (result.results || []).map((row: Record<string, unknown>) => ({
      ...row,
      primary_image: row.primary_image_id ? `/api/images/${row.primary_image_id}` : null,
    }));

    return NextResponse.json({
      success: true,
      data: mapped,
      pagination: {
        page,
        limit,
        total,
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