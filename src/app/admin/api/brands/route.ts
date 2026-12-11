import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { requireCsrf, requireAdminUser } from "@/lib/auth";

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
    const active = searchParams.get("active");

    let query = "SELECT id, name, slug, description, logo_url, sort_order, active, created_at, updated_at FROM brands";
    const params: (string | number)[] = [];

    if (active === "true") {
      query += " WHERE active = 1";
    } else if (active === "false") {
      query += " WHERE active = 0";
    }

    query += " ORDER BY sort_order ASC, name ASC";

    const result = await DB.prepare(query).all();

    return NextResponse.json({
      success: true,
      data: result.results || [],
    });
  } catch (error) {
    console.error("Brands API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch brands" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminUser();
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
    const { name, slug, description, logo_url, sort_order = 0, active = true } = body;

    // Validation
    if (!name || !slug) {
      return NextResponse.json(
        { success: false, error: "Name and slug are required" },
        { status: 400 }
      );
    }

    // Check if slug already exists
    const existing = await DB.prepare("SELECT id FROM brands WHERE slug = ?").bind(slug).first();
    if (existing) {
      return NextResponse.json(
        { success: false, error: "A brand with this slug already exists" },
        { status: 409 }
      );
    }

    const result = await DB.prepare(
      `INSERT INTO brands (name, slug, description, logo_url, sort_order, active)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(name, slug, description || null, logo_url || null, sort_order, active ? 1 : 0).run();

    return NextResponse.json({
      success: true,
      data: { id: result.meta.last_row_id },
    });
  } catch (error) {
    console.error("Create brand error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create brand" },
      { status: 500 }
    );
  }
}