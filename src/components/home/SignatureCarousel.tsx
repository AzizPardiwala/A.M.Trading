"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { motion, AnimatePresence } from "framer-motion";

interface CarouselProduct {
  id: string;
  name: string;
  brand?: string;
  category?: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
}

const placeholderProducts: CarouselProduct[] = [
  { id: "1", name: "Premium Strawberry Syrup", brand: "Monin", category: "Syrups & Crushes", featured: true, imageUrl: undefined, imageAlt: "Premium Strawberry Syrup bottle" },
  { id: "2", name: "Double Cream 35%", brand: "Elle & Vire", category: "Cream & Dairy", featured: true, imageUrl: undefined, imageAlt: "Double Cream carton" },
  { id: "3", name: "Aged Cheddar Block", brand: "Wyke Farms", category: "Cheese", featured: true, imageUrl: undefined, imageAlt: "Aged Cheddar block" },
  { id: "4", name: "Tomato & Basil Sauce", brand: "Mutti", category: "Sauces", featured: false, imageUrl: undefined, imageAlt: "Tomato Basil Sauce jar" },
  { id: "5", name: "Frozen Mixed Berries 1kg", brand: "Horizon", category: "Frozen Foods", featured: false, imageUrl: undefined, imageAlt: "Frozen mixed berries bag" },
  { id: "6", name: "Pure Ghee 500g", brand: "Amul", category: "Ghee & Dairy", featured: true, imageUrl: undefined, imageAlt: "Pure Ghee tin" },
  { id: "7", name: "White Fondant 1kg", brand: "Renshaw", category: "Fondant & Bakery", featured: false, imageUrl: undefined, imageAlt: "White Fondant block" },
  { id: "8", name: "Vanilla Bean Syrup", brand: "Monin", category: "Syrups & Crushes", featured: false, imageUrl: undefined, imageAlt: "Vanilla Bean Syrup bottle" },
];

export function SignatureCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });
  const mediaQueryRef = useRef<MediaQueryList | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    mediaQueryRef.current = mediaQuery;
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const products = placeholderProducts;
  const total = products.length;
  const visibleCount = 5; // Desktop: 5 visible in arc

  const getItemTransform = (index: number) => {
    const relativeIndex = (index - activeIndex + total) % total;
    const center = Math.floor(visibleCount / 2);

    if (relativeIndex > center && relativeIndex < total - center) {
      return { opacity: 0, scale: 0.5, zIndex: 0, offScreen: true };
    }

    const offset = relativeIndex - center;
    const absOffset = Math.abs(offset);

    if (absOffset > center) return { opacity: 0, scale: 0.5, zIndex: 0, offScreen: true };

    const rotateY = offset * 25;
    const translateX = offset * 160;
    const translateZ = -absOffset * 120;
    const scale = 1 - absOffset * 0.12;
    const opacity = 1 - absOffset * 0.15;
    const zIndex = center - absOffset;

    return {
      rotateY,
      translateX,
      translateZ,
      scale,
      opacity,
      zIndex,
      offScreen: false,
    };
  };

  const goToNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev + 1) % placeholderProducts.length);
    setTimeout(() => setIsAnimating(false), reducedMotion ? 0 : 400);
  }, [isAnimating, reducedMotion]);

  const goToPrev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev - 1 + placeholderProducts.length) % placeholderProducts.length);
    setTimeout(() => setIsAnimating(false), reducedMotion ? 0 : 400);
  }, [isAnimating, reducedMotion]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goToNext();
    if (e.key === "ArrowLeft") goToPrev();
  };

  return (
    <Section size="xl" background="default" className="relative overflow-visible">
      <SectionHeader
        label="Signature Range"
        title="Featured Selection"
        description="Curated premium products hand-picked for professional kitchens. Navigate the arc to discover our signature range."
        align="center"
      />

      <div
        className="relative"
        onKeyDown={handleKeyDown}
        role="region"
        aria-label="Product carousel"
        aria-roledescription="carousel"
      >
        {/* Desktop Semicircular Carousel */}
        <div className="hidden lg:block">
          <div
            className="relative h-[500px] flex items-center justify-center perspective-[1000px]"
            role="list"
            aria-label="Featured products"
          >
            <AnimatePresence mode="popLayout">
              {placeholderProducts.map((product, index) => {
                const transform = getItemTransform(index);
                if (transform.offScreen) return null;

                return (
                  <motion.article
                    key={product.id}
                    layout
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transformOrigin: "center center",
                      transform: `
                        translate(-50%, -50%)
                        translateX(${transform.translateX}px)
                        translateZ(${transform.translateZ}px)
                        rotateY(${transform.rotateY}deg)
                        scale(${transform.scale})
                      `,
                      opacity: transform.opacity,
                      zIndex: transform.zIndex,
                    }}
                    initial={false}
                    animate={{
                      opacity: transform.opacity,
                      transform: `
                        translate(-50%, -50%)
                        translateX(${transform.translateX}px)
                        translateZ(${transform.translateZ}px)
                        rotateY(${transform.rotateY}deg)
                        scale(${transform.scale})
                      `,
                      zIndex: transform.zIndex,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    className="w-[280px] cursor-pointer"
                    role="listitem"
                    aria-roledescription="slide"
                    aria-label={`${product.name}${product.featured ? " (Featured)" : ""}`}
                  >
                    <article
                      className="bg-surface-elevated rounded-2xl overflow-hidden border border-border-light shadow-xl transition-all duration-500 hover:shadow-2xl"
                    >
                      <div className="relative aspect-square bg-surface overflow-hidden">
                        <span className="absolute inset-0 flex items-center justify-center text-6xl">
                          {product.category === "Syrups & Crushes" && "🍓"}
                          {product.category === "Cream & Dairy" && "🥛"}
                          {product.category === "Cheese" && "🧀"}
                          {product.category === "Sauces" && "🥫"}
                          {product.category === "Frozen Foods" && "❄️"}
                          {product.category === "Ghee & Dairy" && "🧈"}
                          {product.category === "Fondant & Bakery" && "🎂"}
                        </span>
                        {product.featured && (
                          <span className="absolute top-3 left-3 z-10">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-text-inverse bg-accent rounded-full">
                              Featured
                            </span>
                          </span>
                        )}
                      </div>
                      <div className="p-5 space-y-2">
                        <span className="inline-block px-2 py-0.5 text-xs font-medium text-text-muted bg-surface rounded-full">
                          {placeholderProducts[placeholderProducts.findIndex(p => p.id === product.id)]?.category}
                        </span>
                        <h3 className="text-heading-3 font-semibold text-text-primary line-clamp-1">
                          {product.name}
                        </h3>
                        {product.brand && (
                          <p className="text-body-sm text-text-secondary">{product.brand}</p>
                        )}
                      </div>
                    </article>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="ghost"
              size="lg"
              className="p-3"
              onClick={goToPrev}
              disabled={isAnimating}
              aria-label="Previous product"
              aria-disabled={isAnimating}
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </Button>
            <div className="flex items-center gap-2" aria-live="polite" aria-atomic="true">
              {placeholderProducts.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => !isAnimating && setActiveIndex(index)}
                  disabled={isAnimating}
                  className={`
                    w-2.5 h-2.5 rounded-full transition-all duration-300
                    ${index === activeIndex ? "bg-primary w-8" : "bg-border-medium hover:bg-primary/50"}
                  `}
                  aria-label={`Go to product ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : "false"}
                >
                  <span className="sr-only">Product {index + 1}</span>
                </motion.button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="lg"
              className="p-3"
              onClick={goToNext}
              disabled={isAnimating}
              aria-label="Next product"
              aria-disabled={isAnimating}
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Mobile Adaptive Carousel */}
        <div className="lg:hidden">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                layout
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.4, ease: [0.4, 0, 0.2, 1] }}
              >
                <article className="bg-surface-elevated rounded-2xl overflow-hidden border border-border-light shadow-xl">
                  {placeholderProducts.map((product, index) => (
                    <div key={index} className="aspect-square bg-surface relative flex items-center justify-center">
                      {index === activeIndex ? (
                        <div>
                          <span className="text-7xl">
                            {product.category === "Syrups & Crushes" ? "🍓" : null}
                            {product.category === "Cream & Dairy" ? "🥛" : null}
                            {product.category === "Cheese" ? "🧀" : null}
                            {product.category === "Sauces" ? "🥫" : null}
                            {product.category === "Frozen Foods" ? "❄️" : null}
                            {product.category === "Ghee & Dairy" ? "🧈" : null}
                            {product.category === "Fondant & Bakery" ? "🎂" : null}
                          </span>
                          {product.featured ? (
                            <span className="absolute top-3 left-3 z-10">
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-text-inverse bg-accent rounded-full">
                                Featured
                              </span>
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  ))}
                </article>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

            {/* Mobile Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {placeholderProducts.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => !isAnimating && setActiveIndex(index)}
                  disabled={isAnimating}
                  className={`
                    w-2.5 h-2.5 rounded-full transition-all duration-300
                    ${index === activeIndex ? "bg-primary w-8" : "bg-border-medium hover:bg-primary/50"}
                  `}
                  aria-label={`Go to product ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : "false"}
                >
                  <span className="sr-only">Product {index + 1}</span>
                </motion.button>
              ))}
            </div>

            {/* Mobile Navigation */}
            <div className="flex justify-center gap-4 mt-6">
              <Button
                variant="ghost"
                size="md"
                className="p-2"
                onClick={goToPrev}
                disabled={isAnimating}
                aria-label="Previous product"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="md"
                className="p-2"
                onClick={goToNext}
                disabled={isAnimating}
                aria-label="Next product"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>
          </div>
    </Section>
  );
}