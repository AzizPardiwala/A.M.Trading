"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionContent } from "@/components/ui/Section";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <Section size="xl" background="default" className="relative overflow-hidden">
      {/* Background decorative element */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-5 pointer-events-none" aria-hidden="true" />

      <SectionContent columns={1} className="relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="inline-block px-4 py-1.5 text-xs font-medium text-accent bg-accent/10 rounded-full mb-6"
          >
            Established Family Wholesaler
          </motion.span>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
            className="text-display font-semibold text-text-primary leading-tight tracking-tight mb-6"
          >
            Premium Food Products for
            <br />
            <span className="text-primary">Professional Kitchens</span>
          </motion.h1>

          {/* Supporting description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            className="text-body-lg text-text-secondary leading-relaxed max-w-2xl mx-auto mb-10"
          >
            A.M. Trading supplies premium syrups, dairy, cheese, sauces, frozen foods and bakery ingredients
            to bakeries, cafés, restaurants, hotels and catering businesses.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
              asChild
            >
              <a href="#contact" className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Enquire About Wholesale</span>
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              asChild
            >
              <a href="#products" className="flex items-center gap-2">
                <span>Explore Products</span>
              </a>
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.5 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-body-sm text-text-muted"
          >
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              Family-Owned Business
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              50+ Premium Brands
            </span>
          </motion.div>
        </div>
      </SectionContent>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
        aria-hidden="true"
      >
        <span className="text-xs font-medium uppercase tracking-wider">Scroll to explore</span>
        <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </Section>
  );
}