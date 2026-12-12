"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Package, Info, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useBulkEnquiry } from "@/lib/bulk-enquiry";

interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription?: string;
  description: string;
  packagingInfo?: string;
  specifications?: string;
  featured: boolean;
  active: boolean;
  sortOrder: number;
  primaryImage?: string;
  imageAlt?: string;
  brandId: string;
  categoryId: string;
  brandName?: string;
  categoryName?: string;
  brandSlug?: string;
  categorySlug?: string;
  brandLogo?: string;
  brandLogoAlt?: string;
  featuredOrder?: number;
  images?: Array<{
    id: string;
    r2Key: string;
    altText: string;
    isPrimary: boolean;
    sortOrder: number;
  }>;
  relatedProducts?: Array<{
    id: string;
    name: string;
    slug: string;
    brandName?: string;
    categoryName?: string;
    primaryImage?: string;
    imageAlt?: string;
    featured: boolean;
    sortOrder: number;
  }>;
}

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

const PLACEHOLDER_IMAGE = "/placeholder-product.svg";

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const { addItem, totalItems } = useBulkEnquiry();
  const [inBulkList, setInBulkList] = useState(false);
  const [imageError, setImageError] = useState(false);

  const displayImage = imageError ? PLACEHOLDER_IMAGE : (product.primaryImage ? `${product.primaryImage}?variant=medium` : PLACEHOLDER_IMAGE);
  const displayAlt = product.imageAlt || `${product.name} product image`;

  const toggleBulkList = () => {
    const newInBulkList = !inBulkList;
    setInBulkList(newInBulkList);
    if (newInBulkList) {
      addItem({
        id: product.id,
        name: product.name,
        brand: product.brandName,
        category: product.categoryName,
        shortDescription: product.shortDescription,
        imageUrl: product.primaryImage,
        imageAlt: product.imageAlt,
        packagingInfo: product.packagingInfo,
      });
    }
  };

  return (
    <>
      {/* Breadcrumb */}
      <nav className="mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-body-sm text-text-muted">
          <li>
            <Link
              href="/"
              className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
            >
              Home
            </Link>
          </li>
          <span className="text-text-muted" aria-hidden="true">/</span>
          <li>
            <Link
              href="/products"
              className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
            >
              Products
            </Link>
          </li>
          {product.categorySlug && (
            <>
              <span className="text-text-muted" aria-hidden="true">/</span>
              <li>
                <Link
                  href={`/products/category/${product.categorySlug}`}
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                >
                  {product.categoryName}
                </Link>
              </li>
            </>
          )}
          <span className="text-text-muted" aria-hidden="true">/</span>
          <li aria-current="page" className="text-text-primary font-medium">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Product Hero */}
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="relative aspect-square bg-surface rounded-2xl overflow-hidden border border-border-light"
        >
          <Image
            src={displayImage}
            alt={displayAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            onError={() => setImageError(true)}
            loading="eager"
            placeholder="blur"
            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F4F0E6' width='400' height='400'/%3E%3C/svg%3E"
          />
          {product.featured && (
            <span className="absolute top-4 left-4 z-10">
              <span className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-text-inverse bg-accent rounded-full">
                Featured
              </span>
            </span>
          )}
          <div className="absolute bottom-4 left-4 right-4 z-10">
            <span className="inline-block px-2 py-1 text-xs font-medium text-text-muted bg-white/80 backdrop-blur-sm rounded">
              Placeholder image — Pending Business Confirmation
            </span>
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          className="space-y-6"
        >
          <div>
            {product.brandName && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  {product.brandLogo && (
                    <img
                      src={product.brandLogo}
                      alt={product.brandLogoAlt || `${product.brandName} logo`}
                      className="h-10 w-auto max-w-[120px] object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                      loading="lazy"
                    />
                  )}
                  <p className="text-body font-medium text-text-secondary flex items-center gap-2">
                    <Package className="h-4 w-4" aria-hidden="true" />
                    {product.brandName}
                  </p>
                </div>
              </div>
            )}
            <h1 className="text-display font-semibold text-text-primary mb-4">
              {product.name}
            </h1>
            {product.categoryName && (
              <span className="inline-block px-3 py-1 text-sm font-medium text-text-muted bg-surface rounded-full">
                {product.categoryName}
              </span>
            )}
          </div>

          {product.shortDescription && (
            <p className="text-body-lg text-text-secondary leading-relaxed">
              {product.shortDescription}
            </p>
          )}

          {product.packagingInfo && (
            <div className="flex items-start gap-3 p-4 bg-surface rounded-xl border border-border-light">
              <Info className="h-5 w-5 text-text-muted flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-body-sm font-medium text-text-primary">Packaging</p>
                <p className="text-body-sm text-text-secondary mt-1">{product.packagingInfo}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              variant="primary"
              size="lg"
              className="flex-1"
              onClick={() => {
                const msg = encodeURIComponent(
                  `Hi, I'd like to enquire about ${product.name}${product.brandName ? ` (${product.brandName})` : ""}. Please provide wholesale pricing and availability.`
                );
                window.open(`https://wa.me/?text=${msg}`, "_blank");
              }}
              aria-label={`Enquire about ${product.name} via WhatsApp`}
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </Button>
            <Button
              variant={inBulkList ? "secondary" : "outline"}
              size="lg"
              className="flex-1"
              onClick={toggleBulkList}
              aria-pressed={inBulkList}
              aria-label={inBulkList ? `Remove ${product.name} from bulk list` : `Add ${product.name} to bulk list`}
            >
              {inBulkList ? (
                <>
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <span>In Bulk List</span>
                </>
              ) : (
                <span>Add to Bulk List</span>
              )}
            </Button>
          </div>
          <p className="text-caption text-center">
            Enquiries are handled manually. No online ordering or payment.
          </p>
        </motion.div>
      </div>

      {/* Description & Specifications */}
      <div className="mt-16 grid lg:grid-cols-2 gap-8 lg:gap-12">
        <section aria-labelledby="description-heading">
          <h2 id="description-heading" className="text-heading-2 font-semibold text-text-primary mb-4">
            Product Description
          </h2>
          <p className="text-body text-text-secondary leading-relaxed whitespace-pre-wrap">
            {product.description}
          </p>
        </section>

        {product.specifications && (
          <section aria-labelledby="specs-heading">
            <h2 id="specs-heading" className="text-heading-2 font-semibold text-text-primary mb-4">
              Specifications
            </h2>
            <div className="bg-surface-elevated rounded-xl p-6 border border-border-light">
              <p className="text-body text-text-secondary leading-relaxed whitespace-pre-wrap">
                {product.specifications}
              </p>
            </div>
          </section>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20" aria-labelledby="related-heading">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="inline-block px-3 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full mb-2">
                Browse More
              </span>
              <h2 id="related-heading" className="text-heading-2 font-semibold text-text-primary">
                Related Products
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-body-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
            >
              View All
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {relatedProducts.map((related, index) => (
              <motion.div
                key={related.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Link
                  href={`/products/${related.slug}`}
                  className="group block rounded-2xl overflow-hidden bg-surface-elevated border border-border-light hover:border-accent/50 hover:shadow-xl transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div className="relative aspect-square bg-surface overflow-hidden">
                    <Image
                      src={related.primaryImage || PLACEHOLDER_IMAGE}
                      alt={related.imageAlt || `${related.name} product image`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {related.featured && (
                      <span className="absolute top-3 left-3 z-10">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-text-inverse bg-accent rounded-full">
                          Featured
                        </span>
                      </span>
                    )}
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="text-body font-semibold text-text-primary group-hover:text-primary transition-colors line-clamp-1">
                      {related.name}
                    </h3>
                    {related.brandName && (
                      <p className="text-caption">{related.brandName}</p>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="mt-20 bg-surface rounded-2xl p-8 lg:p-12 text-center border border-border-light">
        <h2 className="text-heading-2 font-semibold text-text-primary mb-4">
          Interested in Bulk Orders?
        </h2>
        <p className="text-body text-text-secondary max-w-xl mx-auto mb-6">
          Contact us for wholesale pricing, minimum order quantities and delivery information.
        </p>
        <Button variant="primary" size="lg" asChild>
          <Link href="/contact">Contact Us</Link>
        </Button>
      </section>
    </>
  );
}