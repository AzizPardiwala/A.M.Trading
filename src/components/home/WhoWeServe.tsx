"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";

const customerTypes = [
  {
    id: "bakeries",
    name: "Bakeries",
    description: "Syrups, fondant, cream, frozen fruits and bakery ingredients for daily production",
    icon: "🍞",
  },
  {
    id: "cafes",
    name: "Cafés",
    description: "Coffee syrups, dairy, sauces and frozen treats for specialty drinks and light bites",
    icon: "☕",
  },
  {
    id: "restaurants",
    name: "Restaurants",
    description: "Cheese, sauces, frozen ingredients and premium dairy for professional kitchens",
    icon: "🍽️",
  },
  {
    id: "hotels",
    name: "Hotels",
    description: "Bulk dairy, frozen foods, breakfast ingredients and catering supplies at scale",
    icon: "🏨",
  },
  {
    id: "catering",
    name: "Catering",
    description: "Bulk ingredients, frozen foods, sauces and dairy for events and functions",
    icon: "🚚",
  },
  {
    id: "food-retail",
    name: "Food Retailers",
    description: "Wholesale supply of premium branded products for resale",
    icon: "🏪",
  },
];

export function WhoWeServe() {
  return (
    <Section size="xl" background="default" className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-3 pointer-events-none" aria-hidden="true" />

      <SectionHeader
        label="Our Customers"
        title="Who We Serve"
        description="A.M. Trading partners with professional food businesses."
        align="center"
      />

      <SectionContent columns={3} gap="lg" className="relative z-10">
        {customerTypes.map((type, index) => (
          <motion.article
            key={type.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: index * 0.08 }}
            whileHover={{ y: -8 }}
            className="group relative"
          >
            <div className="bg-surface-elevated rounded-2xl p-8 border border-border-light hover:border-accent/50 hover:shadow-xl transition-all duration-500 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                {type.icon}
              </div>
              <h3 className="text-heading-3 font-semibold text-text-primary mb-3">
                {type.name}
              </h3>
              <p className="text-body-sm text-text-muted leading-relaxed">
                {type.description}
              </p>
            </div>
          </motion.article>
        ))}
      </SectionContent>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.6 }}
        className="mt-12 text-center"
      >
        <p className="text-body text-text-secondary mb-4">
          Don&apos;t see your business type? We work with food businesses of all sizes.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-text-inverse font-medium rounded-lg transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
        >
          Discuss Your Needs
        </a>
      </motion.div>
    </Section>
  );
}