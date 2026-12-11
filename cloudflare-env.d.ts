// Regenerate with: npx wrangler types --env-interface CloudflareEnv cloudflare-env.d.ts
import type { D1Database, R2Bucket } from "@cloudflare/workers-types";

declare global {
  interface CloudflareEnv {
    DB: D1Database;
    R2_BUCKET: R2Bucket;
    IMAGES?: ImagesBinding;
  }
}

export {};
