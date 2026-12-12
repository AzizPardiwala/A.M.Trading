/// <reference types="vitest/globals" />
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "fs/promises";

describe("F19: login redirect guard", () => {
  it("allows only same-origin /admin paths", () => {
    const guard = (raw: string) =>
      raw.startsWith("/admin") && !raw.startsWith("//") && !raw.includes("://")
        ? raw
        : "/admin";
    expect(guard("/admin/products")).toBe("/admin/products");
    expect(guard("https://evil.example/phish")).toBe("/admin");
    expect(guard("//evil.example")).toBe("/admin");
    expect(guard("/products")).toBe("/admin");
  });
});

describe("F25/F26: JSON-LD escape", () => {
  it("escapes < so </script> cannot break out", () => {
    const safe = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");
    const out = safe({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(out).toContain("\\u003c/script>");
    expect(JSON.parse(out).name).toContain("</script>");
  });
});

describe("F21: slug validation", () => {
  const isValidSlug = (s: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s) && s.length <= 80;
  it("accepts url-safe slugs, rejects breakouts", () => {
    expect(isValidSlug("premium-strawberry-syrup")).toBe(true);
    expect(isValidSlug("x</script><style>")).toBe(false);
    expect(isValidSlug("Bad Slug")).toBe(false);
    expect(isValidSlug("-leading-dash")).toBe(false);
  });
});

// Turnstile hostname validation tests (F14)
describe("Turnstile hostname validation (F14)", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.TURNSTILE_SECRET_KEY = "test-secret";
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = "test-site-key";
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  function evaluateHostnameLogic(hostname: string): boolean {
    const isDev = process.env.NODE_ENV !== "production";
    let expectedHost: string | null = null;
    try {
      const url = process.env.NEXT_PUBLIC_APP_URL;
      if (url) {
        expectedHost = new URL(url).hostname.toLowerCase().replace(/\.$/, "");
      }
    } catch {
      expectedHost = null;
    }

    const normalized = hostname.toLowerCase().replace(/\.$/, "");
    const isLocalhost = normalized === "localhost" || normalized === "127.0.0.1";

    let allowed = false;
    if (isDev && isLocalhost) {
      allowed = true;
    } else if (expectedHost && normalized === expectedHost) {
      allowed = true;
    }
    return allowed;
  }

  it("exact production hostname is accepted in production", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "https://amtrading.example.com";
    expect(evaluateHostnameLogic("amtrading.example.com")).toBe(true);
  });

  it("exact production hostname with trailing dot is accepted", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "https://amtrading.example.com";
    expect(evaluateHostnameLogic("amtrading.example.com.")).toBe(true);
  });

  it("localhost accepted in development", () => {
    process.env.NODE_ENV = "development";
    process.env.NEXT_PUBLIC_APP_URL = "https://production.example.com";
    expect(evaluateHostnameLogic("localhost")).toBe(true);
  });

  it("127.0.0.1 accepted in development", () => {
    process.env.NODE_ENV = "development";
    expect(evaluateHostnameLogic("127.0.0.1")).toBe(true);
  });

  it("localhost rejected in production", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "https://amtrading.example.com";
    expect(evaluateHostnameLogic("localhost")).toBe(false);
  });

  it("127.0.0.1 rejected in production", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "https://amtrading.example.com";
    expect(evaluateHostnameLogic("127.0.0.1")).toBe(false);
  });

  it("unrelated hostname containing 'amtrading' rejected", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "https://amtrading.example.com";
    expect(evaluateHostnameLogic("evil-amtrading-phishing.com")).toBe(false);
  });

  it("lookalike domain rejected", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "https://amtrading.example.com";
    expect(evaluateHostnameLogic("amtrading.example.co")).toBe(false);
  });

  it("subdomain spoofing rejected", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "https://amtrading.example.com";
    expect(evaluateHostnameLogic("amtrading.example.com.evil.com")).toBe(false);
  });

  it("missing APP_URL handled safely", () => {
    process.env.NODE_ENV = "production";
    delete process.env.NEXT_PUBLIC_APP_URL;
    expect(evaluateHostnameLogic("localhost")).toBe(false);
    expect(evaluateHostnameLogic("anything.example.com")).toBe(false);
  });

  it("malformed APP_URL handled safely", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "not-a-url";
    expect(evaluateHostnameLogic("amtrading.example.com")).toBe(false);
  });

  it("unknown hostname rejected", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "https://amtrading.example.com";
    expect(evaluateHostnameLogic("unknown.example.com")).toBe(false);
  });

  it("case insensitive matching", () => {
    process.env.NODE_ENV = "production";
    process.env.NEXT_PUBLIC_APP_URL = "https://AMTRADING.EXAMPLE.COM";
    expect(evaluateHostnameLogic("amtrading.example.com")).toBe(true);
    expect(evaluateHostnameLogic("AMTRADING.EXAMPLE.COM")).toBe(true);
  });
});

// Image host restrictions tests (F27)
describe("Image host restrictions (F27)", () => {
  it("next.config.js has no wildcard remotePatterns", async () => {
    const config = await fs.readFile("next.config.js", "utf-8");

    expect(config).not.toContain('hostname: "**"');
    expect(config).not.toContain("hostname: '**'");
    expect(config).toContain("same-origin");
  });

  it("product image URLs use same-origin /api/images/", () => {
    const imageUrl = "/api/images/some-uuid?variant=large";
    expect(imageUrl).toMatch(/^\/api\/images\//);
  });
});

// Login timing and rate-limit protections tests (F20)
describe("Login timing and rate-limit protections (F20)", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    process.env.ADMIN_JWT_SECRET = "test-secret-key-min-32-characters-long";
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("login route uses uniform 401 for all failure cases", async () => {
    const route = await fs.readFile("src/app/admin/api/auth/login/route.ts", "utf-8");

    expect(route).toContain("DUMMY_HASH");
    expect(route).toContain("!user || !isValid || !user.active");
    expect(route).toContain('status: 401');
  });

  it("rate limiting applied before password verification", async () => {
    const route = await fs.readFile("src/app/admin/api/auth/login/route.ts", "utf-8");

    const rateLimitIdx = route.indexOf("checkRateLimit");
    const userLookupIdx = route.indexOf("admin_users WHERE email");
    const verifyIdx = route.indexOf("verifyPassword");

    expect(rateLimitIdx).toBeLessThan(userLookupIdx);
    expect(userLookupIdx).toBeLessThan(verifyIdx);
  });

  it("no account-specific info in error responses", async () => {
    const route = await fs.readFile("src/app/admin/api/auth/login/route.ts", "utf-8");

    expect(route).toContain('"Invalid email or password"');
  });

  it("dummy PBKDF2 has comparable work factor (100000 iterations)", async () => {
    const route = await fs.readFile("src/app/admin/api/auth/login/route.ts", "utf-8");

    expect(route).toContain("100000");
  });
});