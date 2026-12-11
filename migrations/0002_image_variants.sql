-- Phase 14: Image variant columns for product_images table
-- Generated variant metadata will be stored when variant generation is re-enabled
-- (sharp-wasm32 currently incompatible with Cloudflare Workers runtime)

-- Add columns to product_images for variant tracking
ALTER TABLE product_images ADD COLUMN variant_thumb_key TEXT;
ALTER TABLE product_images ADD COLUMN variant_thumb_width INTEGER;
ALTER TABLE product_images ADD COLUMN variant_thumb_height INTEGER;
ALTER TABLE product_images ADD COLUMN variant_medium_key TEXT;
ALTER TABLE product_images ADD COLUMN variant_medium_width INTEGER;
ALTER TABLE product_images ADD COLUMN variant_medium_height INTEGER;
ALTER TABLE product_images ADD COLUMN variant_large_key TEXT;
ALTER TABLE product_images ADD COLUMN variant_large_width INTEGER;
ALTER TABLE product_images ADD COLUMN variant_large_height INTEGER;
ALTER TABLE product_images ADD COLUMN mime_type TEXT;
ALTER TABLE product_images ADD COLUMN file_size INTEGER;

-- Index for variant key lookups
CREATE INDEX IF NOT EXISTS idx_product_images_variant_thumb ON product_images(variant_thumb_key);
CREATE INDEX IF NOT EXISTS idx_product_images_variant_medium ON product_images(variant_medium_key);
CREATE INDEX IF NOT EXISTS idx_product_images_variant_large ON product_images(variant_large_key);