"use client";

import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { categories, Category } from "@/lib/categories";
import Link from "next/link";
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

        {/* Category Details */}
        <section className="relative">

          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="inline-block px-4 py-1.5 text-xs font-medium text-accent bg-accent/10 rounded-full mb-4">
              Category Details
            </span>
            <h2 className="text-heading-2 font-semibold text-text-primary mb-4">
              About {category.name}
            </h2>
            <p className="max-w-2xl mx-auto text-text-secondary leading-relaxed">
              {category.description || "Category information will be available soon."}
            </p>
            <p className="max-w-2xl mx-auto text-text-secondary leading-relaxed mt-4">
              All products in this category are sourced from trusted brands and maintained to
              the highest quality standards for professional kitchen use.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 mt-12 max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Typical Products in This Category
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary flex-shrink-0" aria-hidden="true">1</span>
                <span className="text-gray-600 dark:text-gray-300">Product details will be available once the catalogue is connected to the database.</span>
              </li>
              <li className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary flex-shrink-0" aria-hidden="true">2</span>
                <span className="text-gray-600 dark:text-gray-300">Products will include detailed specifications, packaging info and bulk enquiry options.</span>
              </li>
              <li className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary flex-shrink-0" aria-hidden="true">3</span>
                <span className="text-gray-600 dark:text-gray-300">All products will feature WhatsApp bulk enquiry and direct contact options.</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
              Ready to discuss your requirements for this category?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <span>Enquire About This Category</span>
            </a>
          </div>
        </section>

        {/* Related Categories */}
        <section className="mt-24">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 text-xs font-medium text-accent bg-accent/10 rounded-full mb-4">
              Browse More
            </span>
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-4">
              Related Categories
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Explore other product categories that complement this range.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {relatedCategories.map((cat) => (
              <article key={cat.slug}>
                <Link
                  href={`/products/category/${cat.slug}`}
                  className="block rounded-2xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-primary/50 hover:shadow-xl transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div
                    className="relative aspect-[4/3] bg-gradient-to-br from-gray-50 dark:bg-gray-900 to-primary/5 overflow-hidden"
                    aria-hidden="true"
                  >
                    <span className="absolute inset-0 flex items-center justify-center text-6xl">
                      {cat.icon}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white hover:text-primary-600 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </section>
    </Container>
  );
}