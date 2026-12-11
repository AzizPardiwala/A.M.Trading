import { NextResponse } from "next/server";
import { getCsrfToken, requireAdminUser } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdminUser();
    const token = await getCsrfToken();
    return NextResponse.json({ token });
  } catch (error) {
    console.error("Error getting CSRF token:", error);
    return NextResponse.json(
      { success: false, error: "Failed to get CSRF token" },
      { status: 500 }
    );
  }
}