"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { categories } from "@/lib/categories";
import Link from "next/link";

export function CategoryShowcase() {
  return (
    <Section size="xl" background="surface" className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary)_0%,_transparent_60%)] opacity-3 pointer-events-none" aria-hidden="true" />

      <SectionHeader
        label="Our Range"
        title="Product Categories"
        description="Explore our comprehensive range of premium food products, carefully selected for professional kitchens."
        align="center"
      />

      <SectionContent columns={4} gap="lg" className="relative z-10">
        {categories.map((category, index) => (
          <motion.article
            key={category.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: index * 0.08 }}
            whileHover={{ y: -8 }}
            className="group relative"
          >
            <Link
              href={`/products/category/${category.slug}`}
              className="block rounded-2xl overflow-hidden bg-surface-elevated border border-border-light hover:border-accent/50 hover:shadow-xl transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {/* Category Image Placeholder */}
              <div
                className="relative aspect-[4/3] bg-gradient-to-br from-surface via-surface to-primary/5 overflow-hidden"
                aria-hidden="true"
              >
                <span className="absolute inset-0 flex items-center justify-center text-6xl">
                  {category.icon}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-block px-3 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full">
                    Category
                  </span>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-1 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.div>
                </div>

                <h3 className="text-heading-3 font-semibold text-text-primary group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-body-sm text-text-muted leading-relaxed">
                  {category.description}
                </p>
              </div>
            </Link>
          </motion.article>
        ))}
      </SectionContent>

      {/* View All CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.6 }}
        className="mt-12 text-center"
      >
        <Button variant="ghost" size="lg" asChild className="inline-flex items-center gap-2">
          <Link href="/products">
            <span>View All Categories</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </Button>
      </motion.div>
    </Section>
  );
}