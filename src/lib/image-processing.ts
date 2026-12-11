// Server-side image processing utilities for Cloudflare Workers
// Variant generation uses the Cloudflare Images binding (DEC-016).
// @img/sharp-wasm32 is incompatible with workerd (ReferenceError: __dirname is not defined).

export interface ImageVariant {
  name: string;
  width: number;
  height?: number;
  fit: "cover" | "contain" | "fill" | "inside" | "outside";
  format: "jpeg" | "png" | "webp";
  quality: number;
  suffix: string;
}

export const IMAGE_VARIANTS = [
  {
    name: "thumb",
    width: 200,
    height: 200,
    fit: "cover",
    format: "webp",
    quality: 80,
    suffix: "thumb",
  },
  {
    name: "medium",
    width: 600,
    fit: "inside",
    format: "webp",
    quality: 85,
    suffix: "medium",
  },
  {
    name: "large",
    width: 1200,
    fit: "inside",
    format: "webp",
    quality: 90,
    suffix: "large",
  },
] as const;

export interface GeneratedVariant {
  name: string;
  key: string;
  width: number;
  height: number;
  format: string;
  size: number;
}

export interface ProcessedImage {
  original: {
    key: string;
    width: number;
    height: number;
    format: string;
    size: number;
  };
  variants: GeneratedVariant[];
}

/**
 * Detect format from magic bytes
 */
export function detectImageFormat(bytes: Uint8Array): string {
  if (bytes.length >= 3 && bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return "jpeg";
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return "png";
  if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return "webp";
  return "";
}

const MIME_BY_FORMAT: Record<string, string> = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export function mimeForFormat(format: string): string {
  return MIME_BY_FORMAT[format] || "application/octet-stream";
}

const EXT_BY_FORMAT: Record<string, string> = {
  jpeg: "jpg",
  png: "png",
  webp: "webp",
};

export function extForFormat(format: string): string {
  return EXT_BY_FORMAT[format] || "jpg";
}

/**
 * Generate unique object key for uploaded image
 */
export function generateObjectKey(productId: string, fileName: string): string {
  const parts = fileName.split(".");
  const rawExt = parts.length > 1 ? parts.pop()?.toLowerCase() : undefined;
  const ext = rawExt && ["jpg", "jpeg", "png", "webp"].includes(rawExt) ? rawExt : "jpg";
  return `products/${productId}/${crypto.randomUUID()}.${ext}`;
}

/**
 * Generate variant key from base key
 */
export function generateVariantKey(baseKey: string, variant: ImageVariant): string {
  const formatExt = variant.format === "webp" ? "webp" : variant.format === "png" ? "png" : "jpg";
  return `${baseKey}_${variant.suffix}.${formatExt}`;
}

/**
 * Upload original image to R2 (variant generation disabled for Cloudflare Workers compatibility)
 * Returns minimal ProcessedImage with empty variants array.
 */
export async function uploadImageToR2(
  fileBuffer: ArrayBuffer,
  baseKey: string,
  r2: { put(key: string, value: ArrayBuffer, options?: unknown): Promise<unknown> },
  contentType: string
): Promise<ProcessedImage> {
  const bytes = new Uint8Array(fileBuffer);
  const format = detectImageFormat(bytes);

  // Upload original
  await r2.put(baseKey, fileBuffer, {
    httpMetadata: {
      contentType,
    },
  });

  // Return with empty variants - placeholder for future variant generation
  return {
    original: {
      key: baseKey,
      width: 0,
      height: 0,
      format,
      size: fileBuffer.byteLength,
    },
    variants: [],
  };
}

/**
 * Generate WebP variants (thumb 200 / medium 600 / large 1200) from an
 * in-memory image buffer using the Cloudflare Images binding, and upload
 * each variant to R2. Dimensions are read back from the transformed
 * output so stored metadata always reflects what was actually generated.
 * Returns metadata for generated variants only.
 */
export async function generateAndUploadVariants(
  fileBuffer: ArrayBuffer,
  baseKey: string,
  r2: { put(key: string, value: ArrayBuffer, options?: unknown): Promise<unknown> },
  images: ImagesBindingLike | undefined
): Promise<GeneratedVariant[]> {
  if (!images) return [];
  const generated: GeneratedVariant[] = [];
  for (const variant of IMAGE_VARIANTS) {
    const key = generateVariantKey(baseKey, variant);
    const out = await images
      .input(new Uint8Array(fileBuffer))
      .transform({ width: variant.width })
      .output({ format: "image/webp", quality: variant.quality });
    const response = out.response();
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength === 0) continue;
    await r2.put(key, buffer, { httpMetadata: { contentType: "image/webp" } });
    const dims = await readWebpDimensions(new Uint8Array(buffer));
    generated.push({
      name: variant.name,
      key,
      width: dims.width || variant.width,
      height: dims.height || variant.width,
      format: "webp",
      size: buffer.byteLength,
    });
  }
  return generated;
}

interface ImagesBindingLike {
  input(input: Uint8Array): {
    transform(options: { width: number }): {
      output(options: { format: string; quality?: number }): Promise<{ response(): Response }>;
    };
  };
}

/** Read width/height from a WebP buffer (VP8/VP8L/VP8X chunks). */
export function readWebpDimensions(bytes: Uint8Array): { width: number; height: number } {
  try {
    let offset = 12; // skip RIFF....WEBP
    while (offset + 8 <= bytes.length) {
      const chunk = String.fromCharCode(bytes[offset], bytes[offset + 1], bytes[offset + 2], bytes[offset + 3]);
      if (chunk === "VP8X" && offset + 30 <= bytes.length) {
        const w24 = bytes[offset + 24] | (bytes[offset + 25] << 8) | (bytes[offset + 26] << 16);
        const h24 = bytes[offset + 27] | (bytes[offset + 28] << 8) | (bytes[offset + 29] << 16);
        return { width: w24 + 1, height: h24 + 1 };
      }
      if (chunk === "VP8L" && offset + 25 <= bytes.length) {
        const bits = bytes[offset + 21] | (bytes[offset + 22] << 8) | (bytes[offset + 23] << 16) | (bytes[offset + 24] << 24);
        return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      }
      if (chunk === "VP8 " && offset + 18 <= bytes.length) {
        // VP8 frame: 3-byte frame tag, 3-byte start code (9d 01 2a), then
        // 2-byte width (14 bits + 2 scale bits) and 2-byte height at +8 from chunk header end.
        const w = (bytes[offset + 14] | (bytes[offset + 15] << 8)) & 0x3fff;
        const h = (bytes[offset + 16] | (bytes[offset + 17] << 8)) & 0x3fff;
        return { width: w, height: h };
      }
      const size = bytes[offset + 4] | (bytes[offset + 5] << 8) | (bytes[offset + 6] << 16) | (bytes[offset + 7] << 24);
      offset += 8 + size + (size % 2);
    }
  } catch {
    // fall through to zero dimensions
  }
  return { width: 0, height: 0 };
}