export interface TurnstileConfig {
  siteKey: string;
  secretKey: string;
  enabled: boolean;
}

export interface TurnstileVerificationResult {
  success: boolean;
  error?: string;
  challenge_ts?: string;
  hostname?: string;
  "error-codes"?: string[];
  action?: string;
  cdata?: string;
}

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function getTurnstileConfig(): TurnstileConfig {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || process.env.TURNSTILE_SITE_KEY || "";
  const secretKey = process.env.TURNSTILE_SECRET_KEY || "";
  const enabled = Boolean(siteKey && secretKey);

  return {
    siteKey,
    secretKey,
    enabled,
  };
}

export async function verifyTurnstileToken(token: string, expectedAction?: string): Promise<TurnstileVerificationResult> {
  const config = getTurnstileConfig();

  if (!config.enabled) {
    // Fail closed when a secret is configured but the site key is missing:
    // silently accepting defeats CAPTCHA (F7/F18). Without any keys (local
    // dev), keep the permissive no-op.
    if (config.secretKey) {
      return { success: false, error: "Turnstile misconfigured: site key missing" };
    }
    return { success: true, error: "Turnstile not configured" };
  }

  if (!token) {
    return { success: false, error: "Turnstile token missing" };
  }

  try {
    const formData = new FormData();
    formData.append("secret", config.secretKey);
    formData.append("response", token);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      body: formData,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return { success: false, error: `Turnstile verification failed: ${response.status}` };
    }

    const result = await response.json() as TurnstileVerificationResult;

    // Strict hostname validation (F14). Exact matches only.
    // - localhost/127.0.0.1: development only (NODE_ENV !== "production")
    // - Production hostname: derived from NEXT_PUBLIC_APP_URL
    // No substring matching, no wildcard suffixes.
    if (result.hostname) {
      const isDev = process.env.NODE_ENV !== "production";
      const expectedHost = (() => {
        try {
          const url = process.env.NEXT_PUBLIC_APP_URL;
          if (!url) return null;
          const parsed = new URL(url);
          return parsed.hostname.toLowerCase().replace(/\.$/, "");
        } catch {
          return null;
        }
      })();

      const normalized = result.hostname.toLowerCase().replace(/\.$/, "");
      const isLocalhost = normalized === "localhost" || normalized === "127.0.0.1";

      let allowed = false;
      if (isDev && isLocalhost) {
        allowed = true;
      } else if (expectedHost && normalized === expectedHost) {
        allowed = true;
      }

      if (!allowed) {
        return { success: false, error: "Turnstile hostname mismatch" };
      }
    }

    // Validate action if provided
    if (expectedAction && result.action && result.action !== expectedAction) {
      return { success: false, error: "Invalid turnstile action" };
    }

    // Check challenge timestamp - reject if older than 5 minutes
    if (result.challenge_ts) {
      const challengeTime = new Date(result.challenge_ts).getTime();
      const now = Date.now();
      if (now - challengeTime > 5 * 60 * 1000) {
        return { success: false, error: "Turnstile challenge expired" };
      }
    }

    return result;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return { success: false, error: "Turnstile verification timeout" };
    }
    return { success: false, error: `Turnstile verification failed: ${error instanceof Error ? error.message : "Unknown error"}` };
  }
}

export function getTurnstileSiteKey(): string {
  const config = getTurnstileConfig();
  return config.siteKey;
}

export function isTurnstileEnabled(): boolean {
  const config = getTurnstileConfig();
  return config.enabled;
}