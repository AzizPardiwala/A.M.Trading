"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import { ProductCard } from "@/components/product/ProductCard";
import { motion } from "framer-motion";
import Link from "next/link";
import { useBulkEnquiry } from "@/lib/bulk-enquiry";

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

export function FeaturedProducts() {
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
    <Section size="xl" background="surface" className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary)_0%,_transparent_60%)] opacity-3 pointer-events-none" aria-hidden="true" />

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
        <Button variant="ghost" size="lg" asChild className="inline-flex items-center gap-2">
          <Link href="/products">
            <span>View All Products</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </Button>
      </motion.div>
    </Section>
  );
}