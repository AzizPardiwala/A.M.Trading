import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
  const secretKey = process.env.TURNSTILE_SECRET_KEY || "";
  const enabled = Boolean(siteKey && secretKey);

  return NextResponse.json({
    enabled,
    siteKey: enabled ? siteKey : "",
  });
}