import { NextResponse } from "next/server";
import { getContactCsrfToken } from "@/lib/contact-csrf";

export async function GET() {
  try {
    const token = await getContactCsrfToken();
    return NextResponse.json({ token });
  } catch (error) {
    console.error("Error getting contact CSRF token:", error);
    return NextResponse.json(
      { success: false, error: "Failed to get CSRF token" },
      { status: 500 }
    );
  }
}
