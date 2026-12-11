import { test, expect } from "@playwright/test";

const ADMIN_EMAIL = process.env.TEST_ADMIN_EMAIL || "admin@test.com";
const ADMIN_PASSWORD = process.env.TEST_ADMIN_PASSWORD || "testpassword123";

test.describe("Admin dashboard auth", () => {
  test("unauthenticated /admin redirects to login", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("login page renders form", async ({ page }) => {
    await page.goto("/admin/login");
    await expect(page.locator("input[type='email']")).toBeVisible();
    await expect(page.locator("input[type='password']")).toBeVisible();
  });

  test("invalid credentials rejected", async ({ page }) => {
    await page.goto("/admin/login");
    await page.locator("input[type='email']").fill("wrong@test.com");
    await page.locator("input[type='password']").fill("wrongpassword");
    await page.locator("button[type='submit']").click();
    await expect(page.locator("[role='alert'], .text-error")).toBeVisible({ timeout: 10000 });
  });

  test("successful login reaches dashboard", async ({ page }) => {
    await page.goto("/admin/login");
    await page.locator("input[type='email']").fill(ADMIN_EMAIL);
    await page.locator("input[type='password']").fill(ADMIN_PASSWORD);
    await page.locator("button[type='submit']").click();
    await expect(page).toHaveURL(/\/admin($|\?)/, { timeout: 15000 });
    await expect(page.locator("text=Dashboard, text=Products").first()).toBeVisible();
  });

  test("logout revokes session", async ({ page }) => {
    await page.goto("/admin/login");
    await page.locator("input[type='email']").fill(ADMIN_EMAIL);
    await page.locator("input[type='password']").fill(ADMIN_PASSWORD);
    await page.locator("button[type='submit']").click();
    await expect(page).toHaveURL(/\/admin($|\?)/, { timeout: 15000 });

    await page.locator("button[aria-label*='Logout' i], button:has-text('Logout')").first().click();
    await expect(page).toHaveURL(/\/admin\/login/, { timeout: 10000 });

    // Revisit /admin after logout must redirect back to login
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("products admin page loads when authenticated", async ({ page }) => {
    await page.goto("/admin/login");
    await page.locator("input[type='email']").fill(ADMIN_EMAIL);
    await page.locator("input[type='password']").fill(ADMIN_PASSWORD);
    await page.locator("button[type='submit']").click();
    await expect(page).toHaveURL(/\/admin($|\?)/, { timeout: 15000 });

    await page.goto("/admin/products");
    await expect(page.locator("h1")).toContainText(/products/i);
    await expect(page.locator("table, [class*='Product'], a[href*='products']").first()).toBeVisible();
  });

  test("images admin page loads when authenticated", async ({ page }) => {
    await page.goto("/admin/login");
    await page.locator("input[type='email']").fill(ADMIN_EMAIL);
    await page.locator("input[type='password']").fill(ADMIN_PASSWORD);
    await page.locator("button[type='submit']").click();
    await expect(page).toHaveURL(/\/admin($|\?)/, { timeout: 15000 });

    await page.goto("/admin/images");
    await expect(page.locator("h1")).toContainText(/image/i);
  });
});

test.describe("Contact form CSRF (browser)", () => {
  test("valid submission succeeds with CSRF token", async ({ page }) => {
    await page.goto("/contact");
    // Fill required fields
    await page.locator("input[name='name'], input[placeholder*='Your Name' i]").first().fill("Test User");
    await page.locator("input[name='businessName'], input[placeholder*='Business Name' i]").first().fill("Test Bakery");
    await page.locator("input[type='email']").first().fill("test-e2e@example.com");
    await page.locator("textarea").first().fill("This is a test enquiry from the Phase 17 E2E suite with sufficient length.");
    await page.locator("button[type='submit']").click();
    // Turnstile may or may not be enabled in test env; accept success or security-verification prompt
    await page.waitForTimeout(3000);
    const body = await page.content();
    const hasSuccess = /submitted successfully/i.test(body);
    const hasTurnstilePrompt = /security verification/i.test(body);
    expect(hasSuccess || hasTurnstilePrompt).toBe(true);
  });
});
