import { describe, it, expect } from "vitest";
import { categories, getCategoryBySlug, getCategoryById } from "@/lib/categories";

describe("categories utilities", () => {
  describe("getCategoryBySlug", () => {
    it("returns category for valid slug", () => {
      const result = getCategoryBySlug("syrups");
      expect(result).toBeDefined();
      expect(result?.slug).toBe("syrups");
      expect(result?.name).toBe("Syrups & Crushes");
    });

    it("returns undefined for invalid slug", () => {
      const result = getCategoryBySlug("nonexistent");
      expect(result).toBeUndefined();
    });

    it("is case sensitive", () => {
      const result = getCategoryBySlug("SYRUPS");
      expect(result).toBeUndefined();
    });
  });

  describe("getCategoryById", () => {
    it("returns category for valid id", () => {
      const category = categories[0];
      const result = getCategoryById(category.id);
      expect(result).toBeDefined();
      expect(result?.id).toBe(category.id);
    });

    it("returns undefined for invalid id", () => {
      const result = getCategoryById("nonexistent-id");
      expect(result).toBeUndefined();
    });
  });

  describe("categories array", () => {
    it("contains 7 categories", () => {
      expect(categories).toHaveLength(7);
    });

    it("has unique slugs", () => {
      const slugs = categories.map((c) => c.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    });

    it("has required fields for each category", () => {
      for (const cat of categories) {
        expect(cat.id).toBeTruthy();
        expect(cat.name).toBeTruthy();
        expect(cat.slug).toBeTruthy();
        expect(typeof cat.description).toBe("string");
      }
    });
  });
});
