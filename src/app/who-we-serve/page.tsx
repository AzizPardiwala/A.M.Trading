import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionContent } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import {
  BakeryIcon,
  CafeIcon,
  RestaurantIcon,
  HotelIcon,
  CateringIcon,
  RetailIcon,
} from "@/components/brand/SectorIcons";
import type { ComponentType } from "react";
import { motion } from "framer-motion";

export const metadata: Metadata = {
  title: "Who We Serve — A.M. Trading",
  description: "A.M. Trading supplies premium food products to bakeries, cafes, restaurants, hotels, catering businesses and food retailers.",
  alternates: {
    canonical: "/who-we-serve",
  },
  openGraph: {
    title: "Who We Serve — A.M. Trading",
    description: "A.M. Trading supplies premium food products to bakeries, cafes, restaurants, hotels, catering businesses and food retailers.",
    type: "website",
    url: "/who-we-serve",
    siteName: "A.M. Trading",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Who We Serve — Bakeries, Cafés, Restaurants & Hotels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Who We Serve — A.M. Trading",
    description: "A.M. Trading supplies premium food products to bakeries, cafes, restaurants, hotels, catering businesses and food retailers.",
    images: ["/og-image.png"],
  },
};

interface CustomerType {
  id: string;
  name: string;
  description: string;
  Icon: ComponentType<{ className?: string }>;
}

const customerTypes: CustomerType[] = [
  { id: "bakeries", name: "Bakeries", Icon: BakeryIcon, description: "Syrups, fondant, cream, frozen fruits and bakery ingredients for daily production." },
  { id: "cafes", name: "Cafés", Icon: CafeIcon, description: "Coffee syrups, dairy, sauces and frozen treats for specialty drinks and light bites." },
  { id: "restaurants", name: "Restaurants", Icon: RestaurantIcon, description: "Cheese, sauces, frozen ingredients and premium dairy for professional kitchens." },
  { id: "hotels", name: "Hotels", Icon: HotelIcon, description: "Bulk dairy, frozen foods, breakfast ingredients and catering supplies at scale." },
  { id: "catering", name: "Catering Businesses", Icon: CateringIcon, description: "Bulk ingredients, frozen foods, sauces and dairy for events and functions." },
  { id: "retailers", name: "Food Retailers", Icon: RetailIcon, description: "Wholesale supply of premium branded products for resale." },
];

export default function WhoWeServePage() {
  return (
    <Container size="xl">
      <section className="py-16 lg:py-24" aria-labelledby="serve-heading">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Our Customers
          </span>
          <h1 id="serve-heading" className="font-display text-5xl font-semibold tracking-tight text-text-primary lg:text-6xl">
            Who We Serve
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary">
            We supply professional food businesses with a comprehensive range of premium products.
          </p>
        </motion.header>

        <SectionContent columns={3} gap="lg">
          {customerTypes.map((type, index) => {
            const Icon = type.Icon;
            return (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                className="group rounded-xl border border-border-light bg-white p-8 text-center shadow-[0_2px_12px_-6px_rgba(20,37,29,0.12)] transition-all duration-300 hover:border-accent/60 hover:shadow-[0_20px_40px_-16px_rgba(20,37,29,0.22)]"
              >
                <div
                  className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary ring-1 ring-border-light transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
                  aria-hidden="true"
                >
                  <Icon className="h-8 w-8" />
                </div>
                <h2 className="mt-6 font-display text-xl font-semibold text-text-primary">{type.name}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">{type.description}</p>
              </motion.div>
            );
          })}
        </SectionContent>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="mt-12 text-center"
        >
          <Button variant="primary" size="lg" asChild>
            <Link href="/contact">Enquire About Wholesale</Link>
          </Button>
        </motion.div>
      </section>
    </Container>
  );
}
