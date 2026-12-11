import { test, expect } from "@playwright/test";

const viewports = [
  { name: "320px mobile", width: 320, height: 568 },
  { name: "375px mobile", width: 375, height: 667 },
  { name: "390px mobile", width: 390, height: 844 },
  { name: "768px tablet", width: 768, height: 1024 },
  { name: "1024px laptop", width: 1024, height: 768 },
  { name: "1440px desktop", width: 1440, height: 900 },
];

for (const vp of viewports) {
  test.describe(`Responsive ${vp.name}`, () => {
    test(`homepage "${vp.name}" has no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);
      await page.screenshot({ path: `test-results/responsive-home-${vp.width}.png`, fullPage: false });
    });

    test(`products "${vp.name}" has no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/products");
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);
    });

    test(`contact "${vp.name}" form usable`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/contact");
      await expect(page.locator("input[type='email']").first()).toBeVisible();
      await expect(page.locator("button[type='submit']")).toBeVisible();
    });
  });
}
