"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface CarouselProduct {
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

type CarouselVariant = "carousel" | "coverflow";

interface ProductCarouselProps {
  products: CarouselProduct[];
  title?: string;
  description?: string;
  label?: string;
  onProductClick?: (product: CarouselProduct) => void;
  onAddToBulkList?: (product: CarouselProduct) => void;
  className?: string;
  variant?: CarouselVariant;
}

const PLACEHOLDER_IMAGE = "/placeholder-product.svg";
const VISIBLE_RANGE = 2;

function spacingForWidth(w: number): number {
  if (w < 640) return 200;
  if (w < 1024) return 270;
  return 330;
}

function getSpringConfig(reduceMotion: boolean | null) {
  if (reduceMotion) return { duration: 0 };
  return {
    type: "spring" as const,
    stiffness: 260,
    damping: 30,
    mass: 0.9,
  };
}

function getCoverflowConfig(reduceMotion: boolean | null, offset: number) {
  if (reduceMotion) return { duration: 0 };
  return {
    type: "spring" as const,
    stiffness: 400,
    damping: 20,
    mass: 1,
    delay: 0,
  };
}

export function ProductCarousel({
  products,
  title = "Products",
  description = "Browse products in this category",
  label = "Product carousel",
  onProductClick,
  onAddToBulkList,
  className = "",
  variant: CarouselVariant = "carousel",
}: ProductCarouselProps) {
  const { variant = "carousel" } = {} as ProductCarouselProps;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [spacing, setSpacing] = useState(330);
  const reduceMotion = useReducedMotion();

  const total = products.length;

  // Responsive spacing: SSR renders desktop default (330); client corrects
  // on mount + resize. No window read during render → no hydration mismatch.
  useEffect(() => {
    const update = () => setSpacing(spacingForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Hooks defined unconditionally; handle total === 0 in logic
  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return;
      setActiveIndex((prev) => {
        const normalized = ((next % total) + total) % total;
        setDirection(normalized > prev ? 1 : normalized < prev ? -1 : 0);
        return normalized;
      });
    },
    [total]
  );

  const goToNext = useCallback(() => goTo(activeIndex + 1), [goTo, activeIndex]);
  const goToPrev = useCallback(() => goTo(activeIndex - 1), [goTo, activeIndex]);

  if (total === 0) {
    return (
      <Section size="xl" background="default" className={`relative ${className}`}>
        <SectionHeader
          label={label}
          title={title}
          description={description}
          align="center"
        />
        <div className="text-center py-16">
          <p className="text-body text-text-secondary">No products available in this category.</p>
        </div>
      </Section>
    );
  }

  const getOffset = (index: number) => {
    let rel = index - activeIndex;
    if (rel > total / 2) rel -= total;
    if (rel < -total / 2) rel += total;
    return rel;
  };

  const active = products[activeIndex];
  const isCoverflow = variant === "coverflow";

  // Select spring config based on variant
  const spring = isCoverflow
    ? getCoverflowConfig(reduceMotion, 0)
    : getSpringConfig(reduceMotion);

  // Coverflow-specific calculations
  const coverflowSpacing = spacing * (isCoverflow ? 1.3 : 1);
  const coverflowRotate = isCoverflow ? 45 : 14;
  const coverflowScale = isCoverflow ? 0.15 : 0.12;
  const coverflowOpacity = isCoverflow ? 0.25 : 0.22;
  const coverflowZIndex = isCoverflow ? 100 : 20;
  const coverflowVisibleRange = isCoverflow ? 3 : 2;

  return (
    <Section size="xl" background="default" className={`relative ${className}`}>
      <SectionHeader
        label={label}
        title={title}
        description={description}
        align="center"
      />

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        className="relative mx-auto w-full max-w-7xl"
        tabIndex={0}
        onKeyDown={(e) => {
          // Don't interfere with typing in inputs or textareas
          const target = e.target as HTMLElement;
          if (
            target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable
          ) {
            return;
          }
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goToNext();
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            goToPrev();
          }
        }}
      >
        {/* Stage — tall enough for cards + shadow, neighbours always in frame */}
        <div
          className="relative h-[430px] sm:h-[480px] lg:h-[520px]"
          style={{ perspective: "var(--carousel-perspective)" }}
        >
          <AnimatePresence initial={false} custom={direction}>
            {products.map((product, index) => {
              const offset = getOffset(index);
              const abs = Math.abs(offset);
              if (abs > coverflowVisibleRange) return null;
              const isActive = offset === 0;

              return (
                <motion.article
                  key={product.id}
                  custom={direction}
                  initial={reduceMotion ? false : { opacity: 0, scale: isCoverflow ? 0.7 : 0.82 }}
                  animate={{
                    x: `calc(-50% + ${offset * coverflowSpacing}px)`,
                    scale: isActive ? 1 : 1 - abs * coverflowScale,
                    opacity: 1 - abs * coverflowOpacity,
                    rotateY: -offset * coverflowRotate,
                    zIndex: coverflowZIndex - abs,
                  }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.8, transition: { duration: 0.25 } }
                  }
                  transition={spring}
                  drag={isCoverflow ? false : isActive ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) goToNext();
                    else if (info.offset.x > 60) goToPrev();
                  }}
                  style={{ position: "absolute", left: "50%", top: "50%", y: "-50%" }}
                  className="w-[var(--carousel-card-width-base)] sm:w-[var(--carousel-card-width-sm)] lg:w-[var(--carousel-card-width-lg)]"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}: ${product.name}`}
                  aria-hidden={!isActive}
                >
                  <Link
                    href={`/products/${product.slug}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={(e) => {
                      if (!isActive) {
                        e.preventDefault();
                        goTo(index);
                      }
                    }}
                    className={`block overflow-hidden rounded-2xl border bg-white transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      isActive
                        ? "border-border-light shadow-[0_32px_64px_-20px_rgba(20,37,29,0.35)]"
                        : "border-border-light/70 shadow-[0_16px_36px_-16px_rgba(20,37,29,0.22)] hover:shadow-[0_24px_48px_-16px_rgba(20,37,29,0.30)]"
                    }`}
                  >
                    <div className="relative aspect-square bg-surface">
                      <Image
                        src={product.imageUrl ?? PLACEHOLDER_IMAGE}
                        alt={product.imageAlt ?? product.name}
                        fill
                        sizes="(max-width: 640px) 250px, 320px"
                        className="object-cover"
                        loading={isActive ? "eager" : "lazy"}
                        draggable={false}
                      />
                      {product.featured && (
                        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-text-on-accent shadow-sm">
                          Featured
                        </span>
                      )}
                      {!isActive && (
                        <span className="absolute inset-0 bg-white/25" aria-hidden="true" />
                      )}
                    </div>
                    <div className="space-y-1 p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                        {product.category}
                      </p>
                      {product.brandLogo && (
                        <div className="mb-2">
                          <img
                            src={product.brandLogo}
                            alt={product.brandLogoAlt || `${product.brand} logo`}
                            className="h-8 w-auto max-w-[100px] object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <h3 className="line-clamp-1 font-display text-lg font-semibold text-text-primary">
                        {product.name}
                      </h3>
                      {product.brand && (
                        <p className="text-sm text-text-secondary">{product.brand}</p>
                      )}
                      {isActive && (
                        <p className="pt-1 text-sm font-medium text-primary">
                          View product →
                        </p>
                      )}
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="md"
            onClick={goToPrev}
            disabled={total <= 1}
            aria-label="Previous product"
            className="rounded-full p-3 shadow-sm transition-transform hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </Button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Carousel position">
            {products.map((product, index) => (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Go to product ${index + 1}: ${product.name}`}
                onClick={() => goTo(index)}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  index === activeIndex ? "w-9 bg-primary" : "w-2.5 bg-border-medium hover:bg-primary/50"
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="md"
            onClick={goToNext}
            disabled={total <= 1}
            aria-label="Next product"
            className="rounded-full p-3 shadow-sm transition-transform hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>

        <p className="mt-4 text-center text-sm text-text-muted" aria-live="polite">
          {activeIndex + 1} of {total} — {active.name}
          {active.brand ? ` · ${active.brand}` : ""}
        </p>
      </div>
    </Section>
  );
}

ProductCarousel.displayName = "ProductCarousel";