"use client";

import Image from "next/image";
import { useState } from "react";
import { MessageCircle, Package, Info } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { motion } from "framer-motion";

export interface ProductCardProps {
  id: string;
  name: string;
  brand?: string;
  category?: string;
  shortDescription?: string;
  imageUrl?: string;
  imageAlt?: string;
  packagingInfo?: string;
  featured?: boolean;
  onEnquiryClick?: (productId: string) => void;
  onWhatsAppClick?: (productId: string) => void;
  onAddToBulkList?: (productId: string) => void;
  inBulkList?: boolean;
  className?: string;
}

const PLACEHOLDER_IMAGE = "/placeholder-product.svg";

export function ProductCard({
  id,
  name,
  brand,
  category,
  shortDescription,
  imageUrl,
  imageAlt,
  packagingInfo,
  featured = false,
  onWhatsAppClick,
  onAddToBulkList,
  inBulkList = false,
  className = "",
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const displayImage = imageError ? PLACEHOLDER_IMAGE : (imageUrl ? `${imageUrl}?variant=thumb` : PLACEHOLDER_IMAGE);
  const displayAlt = imageAlt || `${name} product image`;

  return (
    <motion.article
      className={`group relative ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4, boxShadow: "var(--shadow-lg)" }}
      style={{ willChange: "transform, box-shadow" }}
    >
      <Card variant="default" padding="none" className="h-full flex flex-col overflow-hidden">
        {/* Product Image */}
        <div
          className="relative aspect-square bg-surface overflow-hidden"
          aria-hidden="true"
        >
          <Image
            src={displayImage}
            alt={displayAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`
              object-cover transition-all duration-500 ease-out
              ${isHovered ? "scale-105" : "scale-100"}
            `}
            onError={handleImageError}
            loading="eager"
            placeholder="blur"
            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F4F0E6' width='400' height='400'/%3E%3C/svg%3E"
          />
          {featured && (
            <span className="absolute top-3 left-3 z-10">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-text-inverse bg-accent rounded-full">
                Featured
              </span>
            </span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
        </div>

        {/* Product Info */}
        <CardContent className="flex-1 flex flex-col p-5 space-y-3">
          <div className="space-y-1.5">
            {category && (
              <span className="inline-block px-2 py-0.5 text-xs font-medium text-text-muted bg-surface rounded-full">
                {category}
              </span>
            )}
            <h3 className="text-heading-3 text-text-primary font-semibold line-clamp-1">
              {name}
            </h3>
            {brand && (
              <p className="text-body-sm text-text-secondary flex items-center gap-1">
                <Package className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                <span>{brand}</span>
              </p>
            )}
            {shortDescription && (
              <p className="text-body-sm text-text-muted line-clamp-2">
                {shortDescription}
              </p>
            )}
            {packagingInfo && (
              <p className="text-body-sm text-text-muted flex items-center gap-1">
                <Info className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                <span>{packagingInfo}</span>
              </p>
            )}
          </div>
        </CardContent>

        {/* Actions */}
        <CardFooter className="pt-4 pb-5 px-5 border-t border-border-light">
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <Button
              variant="primary"
              size="md"
              className="flex-1 sm:flex-none"
              onClick={() => onWhatsAppClick?.(id)}
              aria-label={`Enquire about ${name} via WhatsApp`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire</span>
            </Button>

            <Button
              variant={inBulkList ? "secondary" : "outline"}
              size="md"
              className="flex-1 sm:flex-none"
              onClick={() => onAddToBulkList?.(id)}
              aria-label={inBulkList ? `Remove ${name} from bulk list` : `Add ${name} to bulk list`}
              aria-pressed={inBulkList}
            >
              {inBulkList ? (
                <>
                  <span className="text-sm">In List</span>
                </>
              ) : (
                <>
                  <span className="text-sm">Add to List</span>
                </>
              )}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.article>
  );
}

ProductCard.displayName = "ProductCard";