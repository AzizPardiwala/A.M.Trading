// Server-only auth utilities. No JSX, no React here.
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import type { D1Database, R2Bucket } from "@cloudflare/workers-types";


const SESSION_COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

const CSRF_COOKIE_NAME = "csrf_token";
const CSRF_HEADER_NAME = "x-csrf-token";
const CSRF_TOKEN_LENGTH = 32;

function getSecret(): Uint8Array {
  const secret = process.env.ADMIN_JWT_SECRET;
  if (!secret) {
    throw new Error("ADMIN_JWT_SECRET not configured");
  }
  return new TextEncoder().encode(secret);
}

function generateCsrfToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function getCsrfToken(): Promise<string> {
  const store = await cookies();
  let token = store.get(CSRF_COOKIE_NAME)?.value;
  if (!token) {
    token = generateCsrfToken();
    store.set(CSRF_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
  }
  return token;
}

export async function verifyCsrfToken(request: Request): Promise<boolean> {
  const store = await cookies();
  const cookieToken = store.get(CSRF_COOKIE_NAME)?.value;
  const headerToken = request.headers.get("x-csrf-token");

  if (!cookieToken || !headerToken) {
    return false;
  }

  if (cookieToken.length !== headerToken.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < cookieToken.length; i++) {
    diff |= cookieToken.charCodeAt(i) ^ headerToken.charCodeAt(i);
  }
  return diff === 0;
}

export async function requireCsrf(request: Request): Promise<void> {
  const valid = await verifyCsrfToken(request);
  if (!valid) {
    throw new Error("CSRF validation failed");
  }
}

export interface AdminUser {
  id: string;
  email: string;
  password_hash: string;
  role: "super_admin" | "editor";
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SessionPayload {
  userId: string;
  email: string;
  role: "super_admin" | "editor";
  iat: number;
  exp: number;
}

// PBKDF2-SHA256 password hashing (salt$iterations$hash). Never store plaintext.
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iterations = 100_000;
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    keyMaterial,
    256
  );
  const hashHex = Array.from(new Uint8Array(bits))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  const saltHex = Array.from(salt)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `${saltHex}$${iterations}$${hashHex}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  try {
    const [saltHex, iterStr, hashHex] = stored.split("$");
    if (!saltHex || !iterStr || !hashHex) return false;
    const salt = new Uint8Array(saltHex.match(/.{2}/g)!.map((h) => parseInt(h, 16)));
    const iterations = parseInt(iterStr, 10);
    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
      keyMaterial,
      256
    );
    const computed = Array.from(new Uint8Array(bits))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    // constant-time-ish compare
    if (computed.length !== hashHex.length) return false;
    let diff = 0;
    for (let i = 0; i < computed.length; i++) {
      diff |= computed.charCodeAt(i) ^ hashHex.charCodeAt(i);
    }
    return diff === 0;
  } catch {
    return false;
  }
}

export async function createSession(user: {
  id: string;
  email: string;
  role: "super_admin" | "editor";
}): Promise<{ token: string; tokenHash: string; expiresAt: string }> {
  const token = await new SignJWT({ userId: user.id, email: user.email, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());

  // Hash the token for storage (don't store raw JWT)
  const tokenHash = await hashToken(token);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

  // Store session in D1
  const context = await getCloudflareContext({ async: true });
  const DB = context?.env?.DB;
  if (DB) {
    await DB.prepare(
      `INSERT INTO admin_sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)`
    ).bind(user.id, tokenHash, expiresAt).run();
  }

  return { token, tokenHash, expiresAt };
}

async function hashToken(token: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(token);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    const sessionPayload = payload as unknown as SessionPayload;

    // Verify session exists in D1 and is not revoked/expired
    const tokenHash = await hashToken(token);
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;
    if (DB) {
      const session = await DB.prepare(
        `SELECT id FROM admin_sessions WHERE token_hash = ? AND expires_at > datetime('now')`
      ).bind(tokenHash).first();
      if (!session) return null; // Session revoked or expired
    }

    return sessionPayload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySession(token);
}

export async function setSessionCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  if (token) {
    // Revoke session in D1
    const tokenHash = await hashToken(token);
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;
    if (DB) {
      await DB.prepare(`DELETE FROM admin_sessions WHERE token_hash = ?`).bind(tokenHash).run();
    }
  }
  store.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser(): Promise<AdminUser | null> {
  const session = await getSession();
  if (!session) return null;
  const context = await getCloudflareContext({ async: true });
  const DB = context?.env?.DB;
  if (!DB) return null;
  const user = await DB.prepare(
    "SELECT id, email, password_hash, role, active, created_at, updated_at FROM admin_users WHERE id = ?"
  )
    .bind(session.userId)
    .first<AdminUser>();
  if (!user || !user.active) return null;
  return user;
}

export async function authenticateUser(
  email: string,
  password: string
): Promise<{ success: boolean; user?: AdminUser; error?: string }> {
  const context = await getCloudflareContext({ async: true });
  const DB = context?.env?.DB;
  if (!DB) return { success: false, error: "Database not available" };

  const user = await DB.prepare(
    "SELECT id, email, password_hash, role, active FROM admin_users WHERE email = ?"
  )
    .bind(email)
    .first<AdminUser>();

  if (!user) return { success: false, error: "Invalid email or password" };
  if (!user.active) return { success: false, error: "Account is disabled" };

  const ok = await verifyPassword(password, user.password_hash);
  if (!ok) return { success: false, error: "Invalid email or password" };

  return { success: true, user };
}

export async function requireAdminUser() {
  const user = await getCurrentUser();
  if (!user) throw new Error("Authentication required");
  return user;
}

export function requireAuth(
  user: AdminUser | null,
  requiredRole?: "super_admin" | "editor"
): { authorized: boolean; error?: string } {
  if (!user) return { authorized: false, error: "Authentication required" };
  if (requiredRole && user.role !== requiredRole && user.role !== "super_admin") {
    return { authorized: false, error: "Insufficient permissions" };
  }
  return { authorized: true };
}