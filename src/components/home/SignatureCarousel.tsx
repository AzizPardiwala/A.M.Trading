"use client";

import { useState, useCallback, useEffect } from "react";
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

const VISIBLE_RANGE = 2; // show active ±1 fully, ±2 peek

function spacingForWidth(w: number): number {
  if (w < 640) return 200;
  if (w < 1024) return 270;
  return 330;
}

export function SignatureCarousel() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [direction, setDirection] = useState(0);
  const [spacing, setSpacing] = useState(330);
  const reduceMotion = useReducedMotion();

  // Responsive spacing: SSR renders desktop default (330); client corrects
  // on mount + resize. No window read during render → no hydration mismatch.
  useEffect(() => {
    const update = () => setSpacing(spacingForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const total = placeholderProducts.length;

  const goTo = useCallback(
    (next: number) => {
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

  const getOffset = (index: number) => {
    let rel = index - activeIndex;
    if (rel > total / 2) rel -= total;
    if (rel < -total / 2) rel += total;
    return rel;
  };

  const active = placeholderProducts[activeIndex];

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 260, damping: 30, mass: 0.9 };

  return (
    <Section size="xl" background="default" className="relative overflow-hidden">
      <SectionHeader
        label="Signature Range"
        title="Featured Selection"
        description="Curated premium products hand-picked for professional kitchens. Browse with arrows, keys, swipe or drag."
        align="center"
      />

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured products carousel"
        className="relative mx-auto w-full max-w-7xl"
        tabIndex={0}
        onKeyDown={(e) => {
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
          style={{ perspective: "1400px" }}
        >
          <AnimatePresence initial={false} custom={direction}>
            {placeholderProducts.map((product, index) => {
              const offset = getOffset(index);
              const abs = Math.abs(offset);
              if (abs > VISIBLE_RANGE) return null;
              const isActive = offset === 0;

              return (
                <motion.article
                  key={product.id}
                  custom={direction}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.82 }}
                  animate={{
                    x: `calc(-50% + ${offset * spacing}px)`,
                    scale: isActive ? 1 : 1 - abs * 0.12,
                    opacity: 1 - abs * 0.22,
                    rotateY: -offset * 14,
                    zIndex: 20 - abs,
                  }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, transition: { duration: 0.25 } }}
                  transition={spring}
                  drag={isActive ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) goToNext();
                    else if (info.offset.x > 60) goToPrev();
                  }}
                  style={{ position: "absolute", left: "50%", top: "50%", y: "-50%" }}
                  className="w-[250px] sm:w-[290px] lg:w-[320px]"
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
                    className={`block overflow-hidden rounded-2xl border bg-white transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      isActive
                        ? "border-border-light shadow-[0_32px_64px_-20px_rgba(20,37,29,0.35)]"
                        : "border-border-light/70 shadow-[0_16px_36px_-16px_rgba(20,37,29,0.22)] hover:shadow-[0_24px_48px_-16px_rgba(20,37,29,0.30)]"
                    }`}
                  >
                    <div className="relative aspect-square bg-surface">
                      <Image
                        src={product.imageUrl ?? "/placeholder-product.svg"}
                        alt={product.imageAlt ?? product.name}
                        fill
                        sizes="(max-width: 640px) 250px, 320px"
                        className="object-cover"
                        loading="lazy"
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
                      <h3 className="line-clamp-1 font-display text-lg font-semibold text-text-primary">
                        {product.name}
                      </h3>
                      {product.brand && (
                        <p className="text-sm text-text-secondary">{product.brand}</p>
                      )}
                      {isActive && (
                        <p className="pt-1 text-sm font-medium text-primary">
                          View in catalogue →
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
            aria-label="Previous product"
            className="rounded-full p-3 shadow-sm transition-transform hover:scale-105 active:scale-95"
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
            aria-label="Next product"
            className="rounded-full p-3 shadow-sm transition-transform hover:scale-105 active:scale-95"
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
