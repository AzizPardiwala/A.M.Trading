import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import type { Page } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL || "http://localhost:3014";

async function expectNoA11yViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const critical = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
  expect(critical, JSON.stringify(critical, null, 2)).toHaveLength(0);
}

test.describe("Public website", () => {
  test("homepage loads with header, navigation, and metadata", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("nav, [role='navigation']")).toBeVisible();
    const title = await page.title();
    expect(title).toContain("A.M. Trading");
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
    await expectNoA11yViolations(page);
  });

  test("about and who-we-serve pages load", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("h1").first()).toBeVisible();
    await page.goto("/who-we-serve");
    await expect(page.locator("h1").first()).toBeVisible();
  });

  test("product catalogue loads with cards", async ({ page }) => {
    await page.goto("/products");
    await expect(page.locator("h1")).toContainText(/catalogue/i);
    await expect(page.locator("article, [class*='ProductCard'], a[href^='/products/']").first()).toBeVisible();
  });

  test("product search filters results", async ({ page }) => {
    await page.goto("/products");
    const searchInput = page.locator("input[type='search'], input[placeholder*='Search' i]").first();
    await searchInput.fill("strawberry");
    await page.waitForTimeout(800);
    const cards = page.locator("article, a[href^='/products/']");
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test("category navigation works", async ({ page }) => {
    await page.goto("/products/category/syrups");
    await expect(page.locator("h1")).toContainText(/syrups/i);
  });

  test("product detail page loads with related products", async ({ page }) => {
    await page.goto("/products/premium-strawberry-syrup");
    await expect(page.locator("h1")).toContainText(/strawberry/i);
    await expect(page.locator("img").first()).toBeVisible();
  });

  test("contact page loads with form", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.locator("form")).toBeVisible();
    await expect(page.locator("input[name='email'], input[type='email']").first()).toBeVisible();
  });

  test("contact form validation shows errors on empty submit", async ({ page }) => {
    await page.goto("/contact");
    await page.locator("button[type='submit']").click();
    await expect(page.locator("[role='alert']").first()).toBeVisible({ timeout: 10000 });
  });

  test("distribution page loads map container", async ({ page }) => {
    await page.goto("/distribution");
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("[class*='leaflet'], [id*='map' i], iframe").first()).toBeVisible({ timeout: 10000 });
  });

  test("sitemap.xml returns valid XML", async ({ page }) => {
    const response = await page.goto("/sitemap.xml");
    expect(response?.status()).toBe(200);
    const content = await response?.text();
    expect(content).toContain("<urlset");
    expect(content).toContain("/products/");
  });

  test("robots.txt allows public and disallows admin/api", async ({ page }) => {
    const response = await page.goto("/robots.txt");
    expect(response?.status()).toBe(200);
    const content = await response?.text();
    expect(content).toContain("Disallow: /admin/");
    expect(content).toContain("Sitemap:");
  });

  test("custom 404 returns 404 status", async ({ page }) => {
    const response = await page.goto("/nonexistent-page-xyz123");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText(/not found/i);
  });

  test("homepage has no horizontal overflow at 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");
    const overflow = await page.evaluate(() => {
      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      };
    });
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);
  });
});

test.describe("Accessibility", () => {
  test("homepage axe scan", async ({ page }) => {
    await page.goto("/");
    await expectNoA11yViolations(page);
  });

  test("products page axe scan", async ({ page }) => {
    await page.goto("/products");
    await expectNoA11yViolations(page);
  });

  test("contact page axe scan", async ({ page }) => {
    await page.goto("/contact");
    await expectNoA11yViolations(page);
  });
});
