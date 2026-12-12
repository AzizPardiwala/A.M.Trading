import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";
import { authenticateUser, createSession, setSessionCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Rate limiting for login attempts
    const identifier = getClientIdentifier(request);
    const rateLimitResult = await checkRateLimit(identifier, {
      maxRequests: 5,
      windowMs: 15 * 60 * 1000,
      keyPrefix: "ratelimit:login",
    });

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { success: false, error: "Too many login attempts. Please try again later." },
        { status: 429, headers: { "Retry-After": String(rateLimitResult.retryAfter || 900) } }
      );
    }

    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      return NextResponse.json(
        { success: false, error: "Database not available" },
        { status: 503 }
      );
    }

    // Find user by email
    const user = await DB.prepare(
      "SELECT id, email, password_hash, role, active FROM admin_users WHERE email = ?"
    ).bind(email).first<{
      id: string;
      email: string;
      password_hash: string;
      role: "super_admin" | "editor";
      active: number;
    }>();

    const { verifyPassword } = await import("@/lib/auth");
    // Uniform failure path (F20): unknown user, wrong password, and disabled
    // accounts all return identical 401 after a real PBKDF2 comparison.
    // Unknown users verify against a fixed dummy hash so timing matches.
    const DUMMY_HASH =
      "00000000000000000000000000000000$100000$0000000000000000000000000000000000000000000000000000000000000000";
    const hashToVerify = user ? user.password_hash : DUMMY_HASH;
    const isValid = await verifyPassword(password, hashToVerify);
    if (!user || !isValid || !user.active) {
      return NextResponse.json(
        { success: false, error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Create session
    const { createSession, setSessionCookie } = await import("@/lib/auth");
    const { token } = await createSession({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    // Set session cookie
    await setSessionCookie(token);

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}