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

    const brand = await DB.prepare(
      `SELECT id, name, slug, description, logo_url, sort_order, active, created_at, updated_at
       FROM brands
       WHERE id = ?`
    ).bind(id).first();

    if (!brand) {
      return NextResponse.json(
        { success: false, error: "Brand not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: brand,
    });
  } catch (error) {
    console.error("Brand detail API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch brand" },
      { status: 500 }
    );
  }
}

export async function PUT(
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

    const body = await request.json();
    const { name, slug, description, logo_url, sort_order = 0, active = true } = body;

    // Validation
    if (!name || !slug) {
      return NextResponse.json(
        { success: false, error: "Name and slug are required" },
        { status: 400 }
      );
    }

    // Check if brand exists
    const existing = await DB.prepare("SELECT id FROM brands WHERE id = ?").bind(id).first();
    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Brand not found" },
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

    // Check if slug already exists for another brand
    if (slug) {
      const existing = await DB.prepare("SELECT id FROM brands WHERE slug = ? AND id != ?")
        .bind(slug, id).first();
      if (existing) {
        return NextResponse.json(
          { success: false, error: "A brand with this slug already exists" },
          { status: 409 }
        );
      }
    }

    const result = await DB.prepare(
      `UPDATE brands SET name = ?, slug = ?, description = ?, logo_url = ?, sort_order = ?, active = ?, updated_at = datetime('now')
       WHERE id = ?`
    ).bind(name, slug, description || null, logo_url || null, sort_order, active ? 1 : 0, id).run();

    if (result.meta.changes === 0) {
      return NextResponse.json(
        { success: false, error: "Brand not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update brand error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update brand" },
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

    // Check if brand exists
    const brand = await DB.prepare("SELECT id FROM brands WHERE id = ?").bind(id).first();
    if (!brand) {
      return NextResponse.json(
        { success: false, error: "Brand not found" },
        { status: 404 }
      );
    }

    // Check if any products use this brand
    const products = await DB.prepare("SELECT id FROM products WHERE brand_id = ? AND active = 1 LIMIT 1").bind(id).first();
    if (products) {
      return NextResponse.json(
        { success: false, error: "Cannot delete brand with active products" },
        { status: 409 }
      );
    }

    await DB.prepare("DELETE FROM brands WHERE id = ?").bind(id).run();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete brand error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete brand" },
      { status: 500 }
    );
  }
}