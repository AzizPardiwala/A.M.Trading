"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Category } from "@/lib/categories";

interface CategoryGridClientProps {
  categories: Category[];
}

export function CategoryGridClient({ categories }: CategoryGridClientProps) {
  return (
    <Container size="xl">
      <section className="py-16 lg:py-24" aria-labelledby="categories-heading">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-medium text-accent bg-accent/10 rounded-full mb-4">
            Our Range
          </span>
          <h1 id="categories-heading" className="text-display font-semibold text-text-primary mb-6">
            Product Categories
          </h1>
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
            Explore our complete range of premium food products, organised by category for professional kitchens.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <motion.article
              key={category.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
            >
              <Link
                href={`/products/category/${category.slug}`}
                className="block rounded-2xl overflow-hidden bg-white border border-border-light hover:border-primary/50 hover:shadow-xl transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <div
                  className="relative aspect-[4/3] bg-gradient-to-br from-surface via-surface to-primary/5 overflow-hidden"
                  aria-hidden="true"
                >
                  <span className="absolute inset-0 flex items-center justify-center text-6xl">
                    {category.icon}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-heading-3 font-semibold text-text-primary hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-body-sm text-text-secondary leading-relaxed">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    View products
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </Container>
  );
}