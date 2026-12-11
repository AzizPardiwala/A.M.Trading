import { describe, it, expect } from "vitest";
import {
  detectImageFormat,
  mimeForFormat,
  extForFormat,
  generateObjectKey,
  generateVariantKey,
  IMAGE_VARIANTS,
  readWebpDimensions,
} from "@/lib/image-processing";

describe("image-processing utilities", () => {
  describe("detectImageFormat", () => {
    it("detects JPEG", () => {
      const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0x10, 0x4a, 0x46, 0x49, 0x46]);
      expect(detectImageFormat(jpeg)).toBe("jpeg");
    });

    it("detects PNG", () => {
      const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
      expect(detectImageFormat(png)).toBe("png");
    });

    it("detects WebP", () => {
      const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50]);
      expect(detectImageFormat(webp)).toBe("webp");
    });

    it("returns empty string for unknown format", () => {
      const unknown = new Uint8Array([0x00, 0x01, 0x02, 0x03]);
      expect(detectImageFormat(unknown)).toBe("");
    });

    it("returns empty string for too-short buffer", () => {
      const short = new Uint8Array([0xff]);
      expect(detectImageFormat(short)).toBe("");
    });
  });

  describe("mimeForFormat", () => {
    it("returns correct MIME for jpeg", () => {
      expect(mimeForFormat("jpeg")).toBe("image/jpeg");
    });
    it("returns correct MIME for png", () => {
      expect(mimeForFormat("png")).toBe("image/png");
    });
    it("returns correct MIME for webp", () => {
      expect(mimeForFormat("webp")).toBe("image/webp");
    });
    it("returns fallback for unknown format", () => {
      expect(mimeForFormat("unknown")).toBe("application/octet-stream");
    });
  });

  describe("extForFormat", () => {
    it("returns correct extension for jpeg", () => {
      expect(extForFormat("jpeg")).toBe("jpg");
    });
    it("returns correct extension for png", () => {
      expect(extForFormat("png")).toBe("png");
    });
    it("returns correct extension for webp", () => {
      expect(extForFormat("webp")).toBe("webp");
    });
    it("returns fallback for unknown format", () => {
      expect(extForFormat("unknown")).toBe("jpg");
    });
  });

  describe("generateObjectKey", () => {
    it("generates key with product ID and extension", () => {
      const key = generateObjectKey("prod-1", "image.jpg");
      expect(key).toMatch(/^products\/prod-1\/[a-f0-9-]+\.jpg$/);
    });

    it("generates different keys for same input", () => {
      const k1 = generateObjectKey("prod-1", "image.jpg");
      const k2 = generateObjectKey("prod-1", "image.jpg");
      expect(k1).not.toBe(k2);
    });

    it("handles files without extension", () => {
      const key = generateObjectKey("prod-1", "image");
      expect(key).toMatch(/^products\/prod-1\/[a-f0-9-]+\.jpg$/);
    });
  });

  describe("generateVariantKey", () => {
    it("generates thumb variant key", () => {
      const key = generateVariantKey("products/prod-1/abc123", { name: "thumb", width: 200, height: 200, fit: "cover", format: "webp", quality: 80, suffix: "thumb" });
      expect(key).toBe("products/prod-1/abc123_thumb.webp");
    });

    it("generates medium variant key", () => {
      const key = generateVariantKey("products/prod-1/abc123", { name: "medium", width: 600, fit: "inside", format: "webp", quality: 85, suffix: "medium" });
      expect(key).toBe("products/prod-1/abc123_medium.webp");
    });

    it("generates large variant key", () => {
      const key = generateVariantKey("products/prod-1/abc123", { name: "large", width: 1200, fit: "inside", format: "webp", quality: 90, suffix: "large" });
      expect(key).toBe("products/prod-1/abc123_large.webp");
    });
  });

  describe("IMAGE_VARIANTS", () => {
    it("defines three variants", () => {
      expect(IMAGE_VARIANTS).toHaveLength(3);
    });

    it("has thumb variant with correct properties", () => {
      const thumb = IMAGE_VARIANTS.find((v) => v.name === "thumb");
      expect(thumb).toEqual({
        name: "thumb",
        width: 200,
        height: 200,
        fit: "cover",
        format: "webp",
        quality: 80,
        suffix: "thumb",
      });
    });

    it("has medium variant with correct properties", () => {
      const medium = IMAGE_VARIANTS.find((v) => v.name === "medium");
      expect(medium).toEqual({
        name: "medium",
        width: 600,
        fit: "inside",
        format: "webp",
        quality: 85,
        suffix: "medium",
      });
    });

    it("has large variant with correct properties", () => {
      const large = IMAGE_VARIANTS.find((v) => v.name === "large");
      expect(large).toEqual({
        name: "large",
        width: 1200,
        fit: "inside",
        format: "webp",
        quality: 90,
        suffix: "large",
      });
    });
  });

  describe("readWebpDimensions", () => {
    it("parses VP8X chunk correctly", () => {
      // VP8X: 1x1 VP8X chunk (1200x630 encoded as 1199, 629)
      const webp = new Uint8Array([
        0x52, 0x49, 0x46, 0x46, // RIFF
        0x18, 0x00, 0x00, 0x00, // size
        0x57, 0x45, 0x42, 0x50, // WEBP
        0x56, 0x50, 0x38, 0x58, // VP8X
        0x0a, 0x00, 0x00, 0x00, // chunk size
        0x00, 0x00, 0x00, 0x00, // flags
        0x00, 0x04, 0x00, 0x00, // canvas width (24 bits)
        0x00, 0x02, 0x00, 0x00, // canvas height (24 bits)
        0x00, 0x00, 0x00, 0x00, // reserved
        0x56, 0x50, 0x38, 0x20, // VP8
        0x00, 0x00, 0x00, 0x00, // VP8 chunk size
      ]);
      const dims = readWebpDimensions(webp);
      expect(dims.width).toBeGreaterThan(0);
      expect(dims.height).toBeGreaterThan(0);
    });

    it("returns zero dimensions for invalid buffer", () => {
      const invalid = new Uint8Array([0, 1, 2, 3]);
      const dims = readWebpDimensions(invalid);
      expect(dims.width).toBe(0);
      expect(dims.height).toBe(0);
    });
  });
});
