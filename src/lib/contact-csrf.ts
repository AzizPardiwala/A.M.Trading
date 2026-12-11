import { cookies } from "next/headers";

const CONTACT_CSRF_COOKIE = "contact_csrf_token";
const CONTACT_CSRF_HEADER = "x-contact-csrf-token";

/**
 * Public double-submit CSRF token for the contact form (Phase 15).
 * Cookie stays HttpOnly; token is returned in JSON to the legitimate
 * same-origin browser, stored in client memory, and sent back as a header.
 */
export async function getContactCsrfToken(): Promise<string> {
  const store = await cookies();
  let token = store.get(CONTACT_CSRF_COOKIE)?.value;
  if (!token) {
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    token = Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
    store.set(CONTACT_CSRF_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    });
  }
  return token;
}

function parseCookieToken(cookieHeader: string | null): string | undefined {
  if (!cookieHeader) return undefined;
  for (const part of cookieHeader.split(";")) {
    const [name, value] = part.trim().split("=");
    if (name === CONTACT_CSRF_COOKIE && value) return decodeURIComponent(value);
  }
  return undefined;
}

/**
 * Constant-time comparison of cookie token vs header token.
 * Reads the raw Cookie header (works in workerd/OpenNext) and falls back
 * to next/headers cookies() for runtimes where it is available.
 * Returns false when either is missing (fail closed).
 */
export async function verifyContactCsrf(request: Request): Promise<boolean> {
  const headerToken = request.headers.get(CONTACT_CSRF_HEADER);
  let cookieToken = parseCookieToken(request.headers.get("cookie"));
  if (!cookieToken) {
    try {
      const store = await cookies();
      cookieToken = store.get(CONTACT_CSRF_COOKIE)?.value;
    } catch {
      cookieToken = undefined;
    }
  }
  if (!cookieToken || !headerToken) return false;
  if (cookieToken.length !== headerToken.length) return false;
  let diff = 0;
  for (let i = 0; i < cookieToken.length; i++) {
    diff |= cookieToken.charCodeAt(i) ^ headerToken.charCodeAt(i);
  }
  return diff === 0;
}

export const CONTACT_CSRF_HEADER_NAME = CONTACT_CSRF_HEADER;
