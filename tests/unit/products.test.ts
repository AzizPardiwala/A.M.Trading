import { describe, it, expect } from "vitest";
import {
  getProductsByCategory,
  getProductById,
  getFeaturedProducts,
  getAllProducts,
  searchProducts,
  filterProducts,
  placeholderProducts,
} from "@/lib/products";

describe("products utilities", () => {
  describe("getProductsByCategory", () => {
    it("returns products for valid category slug", () => {
      const result = getProductsByCategory("syrups");
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((p) => p.category_slug === "syrups")).toBe(true);
    });

    it("returns empty array for invalid category", () => {
      const result = getProductsByCategory("nonexistent");
      expect(result).toHaveLength(0);
    });

    it("only returns active products", () => {
      const result = getProductsByCategory("syrups");
      expect(result.every((p) => p.active)).toBe(true);
    });
  });

  describe("getProductById", () => {
    it("finds product by id", () => {
      const result = getProductById("prod-1");
      expect(result).toBeDefined();
      expect(result?.id).toBe("prod-1");
    });

    it("finds product by slug", () => {
      const result = getProductById("premium-strawberry-syrup");
      expect(result).toBeDefined();
      expect(result?.slug).toBe("premium-strawberry-syrup");
    });

    it("returns undefined for unknown id", () => {
      const result = getProductById("nonexistent-xyz");
      expect(result).toBeUndefined();
    });
  });

  describe("getFeaturedProducts", () => {
    it("returns only featured active products", () => {
      const result = getFeaturedProducts();
      expect(result.every((p) => p.featured && p.active)).toBe(true);
    });

    it("returns products sorted by featured_order", () => {
      const result = getFeaturedProducts();
      for (let i = 1; i < result.length; i++) {
        const prev = result[i - 1].featured_order ?? 99;
        const curr = result[i].featured_order ?? 99;
        expect(curr).toBeGreaterThanOrEqual(prev);
      }
    });
  });

  describe("getAllProducts", () => {
    it("returns only active products", () => {
      const result = getAllProducts();
      expect(result.every((p) => p.active)).toBe(true);
    });
  });

  describe("searchProducts", () => {
    it("finds products by name", () => {
      const result = searchProducts("strawberry");
      expect(result.length).toBeGreaterThan(0);
      expect(result.some((p) => p.name.toLowerCase().includes("strawberry"))).toBe(true);
    });

    it("finds products by brand", () => {
      const result = searchProducts("monin");
      expect(result.length).toBeGreaterThan(0);
    });

    it("returns empty for no matches", () => {
      const result = searchProducts("nonexistentkeywordxyz");
      expect(result).toHaveLength(0);
    });

    it("is case insensitive", () => {
      const lower = searchProducts("strawberry");
      const upper = searchProducts("STRAWBERRY");
      expect(lower.length).toBe(upper.length);
    });
  });

  describe("filterProducts", () => {
    it("filters by featuredOnly", () => {
      const result = filterProducts(placeholderProducts, { featuredOnly: true });
      expect(result.every((p) => p.featured)).toBe(true);
    });

    it("filters by category slug", () => {
      const result = filterProducts(placeholderProducts, {
        categories: ["syrups"],
      });
      expect(result.every((p) => p.category_slug === "syrups")).toBe(true);
    });

    it("sorts by name-asc", () => {
      const result = filterProducts(placeholderProducts, { sortBy: "name-asc" });
      for (let i = 1; i < result.length; i++) {
        expect(result[i - 1].name.localeCompare(result[i].name)).toBeLessThanOrEqual(0);
      }
    });

    it("sorts by name-desc", () => {
      const result = filterProducts(placeholderProducts, { sortBy: "name-desc" });
      for (let i = 1; i < result.length; i++) {
        expect(result[i - 1].name.localeCompare(result[i].name)).toBeGreaterThanOrEqual(0);
      }
    });
  });
});
