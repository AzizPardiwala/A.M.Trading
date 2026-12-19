"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import { motion, useReducedMotion } from "framer-motion";
import { categories } from "@/lib/categories";
import Link from "next/link";
import Image from "next/image";

export function CategoryShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="what-we-sell" size="xl" background="default" className="relative overflow-hidden">
      <SectionHeader
        label="What We Sell"
        title="Our Product Range"
        description="Explore our comprehensive range of premium food products, carefully selected for professional kitchens."
        align="center"
      />

      <SectionContent columns={4} gap="lg" className="relative z-10">
        {categories.map((category, index) => (
          <motion.article
            key={category.id}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
            whileHover={reduceMotion ? undefined : { y: -6 }}
            className="group"
          >
            <Link
              href={`/products/category/${category.slug}`}
              className="block overflow-hidden rounded-xl border border-border-light bg-white shadow-[0_2px_12px_-6px_rgba(20,37,29,0.12)] transition-all duration-300 hover:border-accent/60 hover:shadow-[0_20px_40px_-16px_rgba(20,37,29,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface" aria-hidden="true">
                <Image
                  src="/placeholder-product.svg"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary backdrop-blur-sm">
                  Placeholder image
                </span>
              </div>

              <div className="space-y-2 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Category
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-text-primary transition-colors group-hover:text-primary">
                  {category.name}
                </h3>
                <p className="line-clamp-2 text-sm leading-relaxed text-text-secondary">
                  {category.description}
                </p>
              </div>
            </Link>
          </motion.article>
        ))}
      </SectionContent>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.5 }}
        className="mt-12 text-center"
      >
        <Button variant="outline" size="lg" asChild>
          <Link href="/products">
            View All Products
            <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
          </Link>
        </Button>
      </motion.div>
    </Section>
  );
}
