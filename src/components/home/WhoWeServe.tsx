"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import {
  BakeryIcon,
  CafeIcon,
  RestaurantIcon,
  HotelIcon,
  CateringIcon,
  RetailIcon,
} from "@/components/brand/SectorIcons";
import type { ComponentType } from "react";

interface CustomerType {
  id: string;
  name: string;
  description: string;
  Icon: ComponentType<{ className?: string }>;
}

const customerTypes: CustomerType[] = [
  {
    id: "bakeries",
    name: "Bakeries",
    description: "Syrups, fondant, cream, frozen fruits and bakery ingredients for daily production.",
    Icon: BakeryIcon,
  },
  {
    id: "cafes",
    name: "Cafés",
    description: "Coffee syrups, dairy, sauces and frozen treats for specialty drinks and light bites.",
    Icon: CafeIcon,
  },
  {
    id: "restaurants",
    name: "Restaurants",
    description: "Cheese, sauces, frozen ingredients and premium dairy for professional kitchens.",
    Icon: RestaurantIcon,
  },
  {
    id: "hotels",
    name: "Hotels",
    description: "Bulk dairy, frozen foods, breakfast ingredients and catering supplies at scale.",
    Icon: HotelIcon,
  },
  {
    id: "catering",
    name: "Catering Businesses",
    description: "Bulk ingredients, frozen foods, sauces and dairy for events and functions.",
    Icon: CateringIcon,
  },
  {
    id: "food-retail",
    name: "Food Retailers",
    description: "Wholesale supply of premium branded products for resale.",
    Icon: RetailIcon,
  },
];

export function WhoWeServe() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="who-we-serve" size="xl" background="surface" className="relative">
      <SectionHeader
        label="Our Customers"
        title="Who We Serve"
        description="Professional food businesses trust A.M. Trading for quality ingredients and dependable wholesale supply."
        align="center"
      />

      <SectionContent columns={3} gap="lg" className="relative z-10">
        {customerTypes.map((type, index) => {
          const Icon = type.Icon;
          return (
            <motion.article
              key={type.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              className="group"
            >
              <div className="flex h-full flex-col rounded-xl border border-border-light bg-white p-8 text-center shadow-[0_2px_12px_-6px_rgba(20,37,29,0.12)] transition-all duration-300 hover:border-accent/60 hover:shadow-[0_20px_40px_-16px_rgba(20,37,29,0.22)]">
                <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary ring-1 ring-border-light transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-text-primary">
                  {type.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
                  {type.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </SectionContent>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.4 }}
        className="mt-12 text-center"
      >
        <p className="mx-auto max-w-xl text-text-secondary">
          Don’t see your business type? We work with food businesses of all sizes.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3 font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Discuss Your Needs
        </Link>
      </motion.div>
    </Section>
  );
}
