"use client";

import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import { motion } from "framer-motion";

export function AboutIntro() {
  return (
    <Section id="about" size="xl" background="surface" className="relative">

      <SectionHeader
        label="Our Story"
        title="About A.M. Trading"
        description="A family-owned business built on quality, reliability and long-term relationships."
        align="center"
      />

      <SectionContent columns={2} gap="xl" className="relative z-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <h3 className="font-display text-3xl font-semibold tracking-tight text-text-primary mb-6 lg:text-4xl">
            A Family Business Built on Trust
          </h3>
          <div className="space-y-5 text-text-secondary leading-relaxed">
            <p>
              A.M. Trading is a family-owned food products wholesaler supplying premium ingredients
              to bakeries, cafés, restaurants, hotels and catering businesses.
            </p>
            <p>
              Since our founding, we have focused on one thing: supplying professional kitchens
              with the quality ingredients they need, reliably and consistently.
            </p>
            <p>
              We understand that professional kitchens depend on consistent quality, reliable delivery
              and responsive service. That&apos;s why we work closely with trusted brands and maintain
              rigorous standards across our entire range.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          className="rounded-xl border border-border-light bg-white p-8 shadow-[0_2px_12px_-6px_rgba(20,37,29,0.12)]"
        >
          <h4 className="font-display text-xl font-semibold text-text-primary mb-6">
            Our Approach
          </h4>
          <dl className="space-y-5">
            <div>
              <dt className="text-body font-semibold text-text-primary">Quality First</dt>
              <dd className="text-body-sm text-text-muted mt-1">
                We source from trusted brands and maintain rigorous quality standards across every product category.
              </dd>
            </div>
            <div>
              <dt className="text-body font-semibold text-text-primary">Reliability</dt>
              <dd className="text-body-sm text-text-muted mt-1">
                Consistent supply, on-time delivery and responsive service — professional kitchens depend on us.
              </dd>
            </div>
            <div>
              <dt className="text-body font-semibold text-text-primary">Relationships</dt>
              <dd className="text-body-sm text-text-muted mt-1">
                Long-term partnerships built on honesty, transparency and understanding our customers&apos; needs.
              </dd>
            </div>
            <div>
              <dt className="text-body font-semibold text-text-primary">Expertise</dt>
              <dd className="text-body-sm text-text-muted mt-1">
                Deep knowledge of professional kitchen requirements across bakery, catering, restaurant and hotel sectors.
              </dd>
            </div>
          </dl>
        </motion.div>
      </SectionContent>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
        className="mt-12 text-center"
      >
        <p className="text-body text-text-secondary mb-4">
          Want to know more about how we can support your business?
        </p>
        <a
          href="/about"
          className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary font-medium rounded-lg transition-colors hover:bg-primary hover:text-text-inverse focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
        >
          Read Our Full Story
        </a>
      </motion.div>
    </Section>
  );
}