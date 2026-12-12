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

    const category = await DB.prepare(
      `SELECT id, name, slug, description, image_url, sort_order, active, created_at, updated_at
       FROM categories
       WHERE id = ?`
    ).bind(id).first();

    if (!category) {
      return NextResponse.json(
        { success: false, error: "Category not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: category,
    });
  } catch (error) {
    console.error("Category detail API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch category" },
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
    const { name, slug, description, image_url, sort_order = 0, active = true } = body;

    // Validation
    if (!name || !slug) {
      return NextResponse.json(
        { success: false, error: "Name and slug are required" },
        { status: 400 }
      );
    }

    // Check if category exists
    const existing = await DB.prepare("SELECT id FROM categories WHERE id = ?").bind(id).first();
    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Category not found" },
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

    // Check if slug already exists for another category
    if (slug) {
      const existing = await DB.prepare("SELECT id FROM categories WHERE slug = ? AND id != ?")
        .bind(slug, id).first();
      if (existing) {
        return NextResponse.json(
          { success: false, error: "A category with this slug already exists" },
          { status: 409 }
        );
      }
    }

    const result = await DB.prepare(
      `UPDATE categories SET name = ?, slug = ?, description = ?, image_url = ?, sort_order = ?, active = ?, updated_at = datetime('now')
       WHERE id = ?`
    ).bind(name, slug, description || null, image_url || null, sort_order, active ? 1 : 0, id).run();

    if (result.meta.changes === 0) {
      return NextResponse.json(
        { success: false, error: "Category not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update category error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update category" },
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

    // Check if category exists
    const category = await DB.prepare("SELECT id FROM categories WHERE id = ?").bind(id).first();
    if (!category) {
      return NextResponse.json(
        { success: false, error: "Category not found" },
        { status: 404 }
      );
    }

    // Check if any products use this category
    const products = await DB.prepare("SELECT id FROM products WHERE category_id = ? AND active = 1 LIMIT 1").bind(id).first();
    if (products) {
      return NextResponse.json(
        { success: false, error: "Cannot delete category with active products" },
        { status: 409 }
      );
    }

    await DB.prepare("DELETE FROM categories WHERE id = ?").bind(id).run();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete category error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete category" },
      { status: 500 }
    );
  }
}