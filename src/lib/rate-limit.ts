import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextRequest } from "next/server";

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
  keyPrefix: string;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetTime: number;
  retryAfter?: number;
}

const DEFAULT_CONFIG: RateLimitConfig = {
  maxRequests: 5,
  windowMs: 15 * 60 * 1000, // 15 minutes
  keyPrefix: "ratelimit:contact",
};

export async function checkRateLimit(
  identifier: string,
  config: Partial<RateLimitConfig> = {}
): Promise<RateLimitResult> {
  const finalConfig = { ...DEFAULT_CONFIG, ...config };
  const key = `${finalConfig.keyPrefix}:${identifier}`;

  try {
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      // If D1 is not available, allow the request but log a warning
      console.warn("Rate limit check skipped: D1 database binding not available");
      return {
        allowed: true,
        remaining: finalConfig.maxRequests,
        resetTime: Date.now() + finalConfig.windowMs,
      };
    }

    const now = Date.now();
    const windowStart = now - finalConfig.windowMs;

    // Atomic upsert with count increment using SQLite's ON CONFLICT
    // This is atomic - no race condition between read and write
    const result = await DB.prepare(
      `INSERT INTO rate_limits (key, count, window_start) VALUES (?, 1, ?)
       ON CONFLICT(key) DO UPDATE SET
         count = CASE
           WHEN rate_limits.window_start < ? THEN 1
           ELSE rate_limits.count + 1
         END,
         window_start = CASE
           WHEN rate_limits.window_start < ? THEN excluded.window_start
           ELSE rate_limits.window_start
         END
       RETURNING count, window_start`
    ).bind(key, now, windowStart, windowStart).first<{ count: number; window_start: number }>();

    if (!result) {
      // Should not happen with RETURNING, but fallback
      console.warn("Rate limit upsert returned no result");
      return {
        allowed: true,
        remaining: finalConfig.maxRequests,
        resetTime: Date.now() + finalConfig.windowMs,
      };
    }

    const currentCount = result.count;
    const windowStartTime = result.window_start;

    // Clean up old entries for other keys (run periodically, not every request)
    // This is a best-effort cleanup, not critical for correctness
    if (Math.random() < 0.01) {
      DB.prepare(`DELETE FROM rate_limits WHERE window_start < ?`).bind(windowStart).run();
    }

    const remaining = Math.max(0, finalConfig.maxRequests - currentCount);
    const allowed = currentCount <= finalConfig.maxRequests;

    const resetTime = windowStartTime + finalConfig.windowMs;
    const retryAfter = allowed ? undefined : Math.ceil((resetTime - Date.now()) / 1000);

    return {
      allowed,
      remaining,
      resetTime,
      retryAfter,
    };
  } catch (error) {
    console.error("Rate limit check failed:", error);
    // On error, allow the request but log the error (fail-open for availability)
    return {
      allowed: true,
      remaining: finalConfig.maxRequests,
      resetTime: Date.now() + finalConfig.windowMs,
    };
  }
}

export function getClientIdentifier(request: NextRequest): string {
  // Use CF-Connecting-IP header (Cloudflare sets this at edge, cannot be spoofed by client)
  const cfIp = request.headers.get("CF-Connecting-IP");
  if (cfIp) return cfIp;

  // In Cloudflare Workers context, CF-Connecting-IP should always be present
  // Fallbacks are only for local development without Cloudflare
  const forwardedFor = request.headers.get("X-Forwarded-For");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();

  const realIp = request.headers.get("X-Real-IP");
  if (realIp) return realIp;

  // Last resort: hash of user agent (only for local dev without Cloudflare)
  const userAgent = request.headers.get("User-Agent") || "unknown";
  return `ua:${Buffer.from(userAgent).toString("base64").slice(0, 32)}`;
}