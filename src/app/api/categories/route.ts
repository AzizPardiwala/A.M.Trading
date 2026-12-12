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
    const active = searchParams.get("active");

    // Public API: active records only (F23/F24). Admin full-list uses /admin/api.
    let query = "SELECT id, name, slug, description, image_url, sort_order, active FROM categories WHERE active = 1";
    const params: (string | number)[] = [];

    query += " ORDER BY sort_order ASC, name ASC";

    const result = await DB.prepare(query).all();

    return NextResponse.json({
      success: true,
      data: result.results,
    });
  } catch (error) {
    console.error("Categories API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}