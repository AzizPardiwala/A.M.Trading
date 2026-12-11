"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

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
  { id: "1", name: "Premium Strawberry Syrup", brand: "Monin", category: "Syrups & Crushes", featured: true, imageUrl: "/placeholder-product.svg", imageAlt: "Premium Strawberry Syrup bottle (placeholder)" },
  { id: "2", name: "Double Cream 35%", brand: "Elle & Vire", category: "Cream & Dairy", featured: true, imageUrl: "/placeholder-product.svg", imageAlt: "Double Cream carton (placeholder)" },
  { id: "3", name: "Aged Cheddar Block", brand: "Wyke Farms", category: "Cheese", featured: true, imageUrl: "/placeholder-product.svg", imageAlt: "Aged Cheddar block (placeholder)" },
  { id: "4", name: "Tomato & Basil Sauce", brand: "Mutti", category: "Sauces", featured: false, imageUrl: "/placeholder-product.svg", imageAlt: "Tomato and Basil Sauce jar (placeholder)" },
  { id: "5", name: "Frozen Mixed Berries 1kg", brand: "Horizon", category: "Frozen Foods", featured: false, imageUrl: "/placeholder-product.svg", imageAlt: "Frozen mixed berries bag (placeholder)" },
  { id: "6", name: "Pure Ghee 500g", brand: "Amul", category: "Ghee & Dairy", featured: true, imageUrl: "/placeholder-product.svg", imageAlt: "Pure Ghee tin (placeholder)" },
  { id: "7", name: "White Fondant 1kg", brand: "Renshaw", category: "Fondant & Bakery", featured: false, imageUrl: "/placeholder-product.svg", imageAlt: "White Fondant block (placeholder)" },
  { id: "8", name: "Vanilla Bean Syrup", brand: "Monin", category: "Syrups & Crushes", featured: false, imageUrl: "/placeholder-product.svg", imageAlt: "Vanilla Bean Syrup bottle (placeholder)" },
];

const VISIBLE = 5;

export function SignatureCarousel() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isAnimating, setIsAnimating] = useState(false);
  const reduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const total = placeholderProducts.length;

  const goTo = useCallback(
    (next: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setActiveIndex(((next % total) + total) % total);
      setTimeout(() => setIsAnimating(false), reduceMotion ? 0 : 450);
    },
    [isAnimating, reduceMotion, total]
  );

  const goToNext = useCallback(() => goTo(activeIndex + 1), [goTo, activeIndex]);
  const goToPrev = useCallback(() => goTo(activeIndex - 1), [goTo, activeIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goToNext, goToPrev]);

  const getOffset = (index: number) => {
    let rel = index - activeIndex;
    if (rel > total / 2) rel -= total;
    if (rel < -total / 2) rel += total;
    return rel;
  };

  const active = placeholderProducts[activeIndex];

  return (
    <Section size="xl" background="default" className="relative overflow-hidden">
      <SectionHeader
        label="Signature Range"
        title="Featured Selection"
        description="Curated premium products hand-picked for professional kitchens. Use the arrows or swipe to explore."
        align="center"
      />

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured products carousel"
        className="relative mx-auto w-full max-w-6xl"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) < 40) return;
          if (dx < 0) goToNext();
          else goToPrev();
        }}
      >
        {/* Stage: centered coverflow — active card dead-center via left-1/2 -translate-x-1/2 */}
        <div className="relative flex h-[420px] items-center justify-center sm:h-[460px] lg:h-[500px]" style={{ perspective: "1200px" }}>
          <AnimatePresence mode="popLayout">
            {placeholderProducts.map((product, index) => {
              const offset = getOffset(index);
              const abs = Math.abs(offset);
              if (abs > 2) return null;
              const isActive = offset === 0;
              return (
                <motion.article
                  key={product.id}
                  layout={!reduceMotion}
                  initial={false}
                  animate={{
                    x: `calc(-50% + ${offset * (typeof window !== "undefined" && window.innerWidth < 640 ? 170 : 330)}px)`,
                    scale: 1 - abs * 0.08,
                    opacity: 1 - abs * 0.18,
                    rotateY: -offset * 18,
                    zIndex: 10 - abs,
                  }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: "absolute", left: "50%", top: "50%", y: "-50%", perspective: "1200px" }}
                  className="w-[260px] sm:w-[300px] lg:w-[320px]"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}: ${product.name}`}
                  aria-hidden={!isActive}
                >
                  <Link
                    href="/products"
                    tabIndex={isActive ? 0 : -1}
                    onClick={(e) => {
                      if (!isActive) {
                        e.preventDefault();
                        goTo(index);
                      }
                    }}
                    className="block overflow-hidden rounded-2xl border border-border-light bg-white shadow-[0_24px_48px_-20px_rgba(20,37,29,0.28)] transition-shadow hover:shadow-[0_32px_64px_-20px_rgba(20,37,29,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <div className="relative aspect-square bg-surface">
                      <Image
                        src={product.imageUrl ?? "/placeholder-product.svg"}
                        alt={product.imageAlt ?? product.name}
                        fill
                        sizes="(max-width: 640px) 260px, 320px"
                        className="object-cover"
                        loading="lazy"
                      />
                      {product.featured && (
                        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-text-on-accent">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="space-y-1 p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                        {product.category}
                      </p>
                      <h3 className="line-clamp-1 font-display text-lg font-semibold text-text-primary">
                        {product.name}
                      </h3>
                      {product.brand && (
                        <p className="text-sm text-text-secondary">{product.brand}</p>
                      )}
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-2 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="md"
            onClick={goToPrev}
            disabled={isAnimating}
            aria-label="Previous product"
            className="rounded-full p-3"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </Button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Carousel position">
            {placeholderProducts.map((product, index) => (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Go to product ${index + 1}: ${product.name}`}
                onClick={() => !isAnimating && goTo(index)}
                disabled={isAnimating}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  index === activeIndex ? "w-8 bg-primary" : "w-2.5 bg-border-medium hover:bg-primary/50"
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="md"
            onClick={goToNext}
            disabled={isAnimating}
            aria-label="Next product"
            className="rounded-full p-3"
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
