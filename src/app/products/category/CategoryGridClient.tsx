"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import { ProductCard } from "@/components/product/ProductCard";
import { categories, Category } from "@/lib/categories";
import { useBulkEnquiry } from "@/lib/bulk-enquiry";

interface CategoryGridClientProps {
  categories: Category[];
}

const featuredProducts = [
  {
    id: "fp-1",
    name: "Premium Strawberry Syrup",
    brand: "Monin",
    category: "Syrups & Crushes",
    shortDescription: "Intense strawberry flavour, perfect for drinks and desserts",
    packagingInfo: "700ml glass bottle",
    imageUrl: undefined,
    imageAlt: "Premium Strawberry Syrup bottle",
    featured: true,
  },
  {
    id: "fp-2",
    name: "Double Cream 35%",
    brand: "Elle & Vire",
    category: "Cream & Dairy",
    shortDescription: "Rich, stable cream ideal for whipping and cooking",
    packagingInfo: "1L carton",
    imageUrl: undefined,
    imageAlt: "Double Cream carton",
    featured: true,
  },
  {
    id: "fp-3",
    name: "Aged Cheddar Block",
    brand: "Wyke Farms",
    category: "Cheese",
    shortDescription: "Mature cheddar with rich, complex flavour profile",
    packagingInfo: "2.5kg block",
    imageUrl: undefined,
    imageAlt: "Aged Cheddar block",
    featured: true,
  },
  {
    id: "fp-4",
    name: "Tomato & Basil Sauce",
    brand: "Mutti",
    category: "Sauces",
    shortDescription: "Authentic Italian sauce, ready to use",
    packagingInfo: "400g jar",
    imageUrl: undefined,
    imageAlt: "Tomato Basil Sauce jar",
    featured: false,
  },
  {
    id: "fp-5",
    name: "Frozen Mixed Berries 1kg",
    brand: "Horizon",
    category: "Frozen Foods",
    shortDescription: "Premium berry mix, individually quick frozen",
    packagingInfo: "1kg bag",
    imageUrl: undefined,
    imageAlt: "Frozen mixed berries bag",
    featured: false,
  },
  {
    id: "fp-6",
    name: "Pure Ghee 500g",
    brand: "Amul",
    category: "Ghee & Dairy",
    shortDescription: "Traditional clarified butter, rich aroma",
    packagingInfo: "500g tin",
    imageUrl: undefined,
    imageAlt: "Pure Ghee tin",
    featured: true,
  },
];

export function CategoryGridClient({ categories }: CategoryGridClientProps) {
  const { addItem, items } = useBulkEnquiry();

  const handleAddToBulkList = (product: (typeof featuredProducts)[number]) => {
    addItem({
      id: product.id,
      name: product.name,
      brand: product.brand,
      category: product.category,
      shortDescription: product.shortDescription,
      imageUrl: product.imageUrl,
      imageAlt: product.imageAlt,
      packagingInfo: product.packagingInfo,
    });
  };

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

        {/* Featured Selection */}
        <Section size="xl" background="surface" className="relative mt-16">
          <SectionHeader
            label="Featured Selection"
            title="Highlighted Products"
            description="Our buyers' top picks — premium products chosen for quality, versatility and value in professional kitchens."
            align="center"
          />

          <SectionContent columns={3} gap="lg" className="relative z-10">
            {featuredProducts.map((product, index) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: index * 0.1 }}
              >
                <ProductCard
                  id={product.id}
                  name={product.name}
                  brand={product.brand}
                  category={product.category}
                  shortDescription={product.shortDescription}
                  imageUrl={product.imageUrl}
                  imageAlt={product.imageAlt}
                  packagingInfo={product.packagingInfo}
                  featured={product.featured}
                  onWhatsAppClick={(id) => {
                    const p = featuredProducts.find((x) => x.id === id);
                    const msg = encodeURIComponent(
                      `Hi, I'd like to enquire about ${p?.name ?? product.name}${p?.brand ? ` (${p.brand})` : ""}. Please provide wholesale pricing and availability.`
                    );
                    window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
                  }}
                  inBulkList={items.some((item) => item.id === product.id)}
                  onAddToBulkList={() => handleAddToBulkList(product)}
                />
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
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-primary font-semibold underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              <span>View All Products</span>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </Section>
      </section>
    </Container>
  );
}