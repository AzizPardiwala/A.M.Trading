"use client";

import { Section, SectionHeader } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { categories, Category } from "@/lib/categories";
import { CategoryCarouselClient } from "./CategoryCarouselClient";

interface CategoryContentProps {
  category: Category;
  relatedCategories: Category[];
}

export function CategoryContentClient({ category, relatedCategories }: CategoryContentProps) {
  return (
    <Container size="xl">
      <section className="py-16 lg:py-24" aria-labelledby="category-heading">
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
            <span className="text-text-muted" aria-hidden="true">/</span>
            <li aria-current="page" className="text-text-primary font-medium">
              {category.name}
            </li>
          </ol>
        </nav>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-medium text-accent bg-accent/10 rounded-full mb-4">
            Category
          </span>
          <h1 id="category-heading" className="text-display font-semibold text-text-primary mb-6">
            {category.name}
          </h1>
          <p className="max-w-2xl mx-auto text-body-lg text-text-secondary">
            {category.description}
          </p>
        </div>

        {/* Category Image Placeholder */}
        <div className="relative aspect-[16/9] max-w-4xl mx-auto mb-16 rounded-2xl overflow-hidden bg-gradient-to-br from-surface via-surface to-primary/5">
          <span className="absolute inset-0 flex items-center justify-center text-8xl" aria-hidden="true">
            {category.icon || "📦"}
          </span>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute bottom-4 left-4 text-xs font-medium text-text-muted bg-white/80 px-2 py-1 rounded">
            Placeholder image — Pending Business Confirmation
          </span>
        </div>

        {/* Product Carousel */}
        <CategoryCarouselClient
          categorySlug={category.slug}
          categoryName={category.name}
        />
      </section>
    </Container>
  );
}