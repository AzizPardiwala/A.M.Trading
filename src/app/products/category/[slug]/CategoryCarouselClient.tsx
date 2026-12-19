"use client";

import { useEffect, useState, useCallback } from "react";
import { ProductCarousel } from "@/components/product/ProductCarousel";

interface CarouselProduct {
  id: string;
  name: string;
  slug: string;
  brand?: string;
  category?: string;
  shortDescription?: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
  packagingInfo?: string;
  brandLogo?: string;
  brandLogoAlt?: string;
}

interface CategoryCarouselClientProps {
  categorySlug: string;
  categoryName: string;
}

export function CategoryCarouselClient({ categorySlug, categoryName }: CategoryCarouselClientProps) {
  const [products, setProducts] = useState<CarouselProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    // Don't set loading here - it's already true from initial state
    try {
      const response = await fetch(`/api/products?category=${categorySlug}&active=true&limit=100`);
      const data = await response.json();
      if (data.success && data.data) {
        setProducts(data.data.map((p: Record<string, unknown>) => ({
          id: String(p.id),
          name: String(p.name),
          slug: String(p.slug),
          brand: p.brand_name ? String(p.brand_name) : undefined,
          category: p.category_name ? String(p.category_name) : undefined,
          shortDescription: p.short_description ? String(p.short_description) : undefined,
          imageUrl: p.primary_image_id ? `/api/images/${String(p.primary_image_id)}?variant=thumb` : undefined,
          imageAlt: p.image_alt ? String(p.image_alt) : undefined,
          featured: Boolean(p.featured),
          packagingInfo: p.packaging_info ? String(p.packaging_info) : undefined,
          brandLogo: p.brand_logo ? String(p.brand_logo) : undefined,
          brandLogoAlt: p.brand_logo_alt ? String(p.brand_logo_alt) : undefined,
        })));
      } else {
        setError(data.error || "Failed to fetch products");
      }
    } catch (err) {
      setError("Failed to fetch products");
    } finally {
      setIsLoading(false);
    }
  }, [categorySlug]);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    const loadProducts = async () => {
      // Initial loading is already true, don't set it again
      try {
        const response = await fetch(`/api/products?category=${categorySlug}&active=true&limit=100`, { signal: controller.signal });
        const data = await response.json();
        if (mounted) {
          if (data.success && data.data) {
            setProducts(data.data.map((p: Record<string, unknown>) => ({
              id: String(p.id),
              name: String(p.name),
              slug: String(p.slug),
              brand: p.brand_name ? String(p.brand_name) : undefined,
              category: p.category_name ? String(p.category_name) : undefined,
              shortDescription: p.short_description ? String(p.short_description) : undefined,
              imageUrl: p.primary_image_id ? `/api/images/${String(p.primary_image_id)}?variant=thumb` : undefined,
              imageAlt: p.image_alt ? String(p.image_alt) : undefined,
              featured: Boolean(p.featured),
              packagingInfo: p.packaging_info ? String(p.packaging_info) : undefined,
              brandLogo: p.brand_logo ? String(p.brand_logo) : undefined,
              brandLogoAlt: p.brand_logo_alt ? String(p.brand_logo_alt) : undefined,
            })));
          } else {
            setError(data.error || "Failed to fetch products");
          }
        }
      } catch (err) {
        if (mounted && err instanceof Error && err.name !== "AbortError") {
          setError("Failed to fetch products");
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    loadProducts();
    return () => {
      mounted = false;
      controller.abort();
    };
  }, [categorySlug]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent" />
        <span className="sr-only">Loading products...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-body text-text-secondary mb-4">{error}</p>
      </div>
    );
  }

  return (
    <ProductCarousel
      products={products}
      title={categoryName}
      description={`Explore ${categoryName.toLowerCase()} products`}
      label={`${categoryName} products carousel`}
      variant="coverflow"
    />
  );
}