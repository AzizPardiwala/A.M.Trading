"use client";

import { MapPin, Truck, CheckCircle, Map } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import { DisplayText } from "@/components/ui/Heading";
import { motion } from "framer-motion";

export function DistributionTeaser() {
  return (
    <Section size="xl" background="default" className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-3 pointer-events-none" aria-hidden="true" />

      <SectionHeader
        label="Our Reach"
        title="Distribution Network"
        description="We are building a distribution network to serve professional food businesses. Specific coverage areas and delivery schedules will be confirmed."
        align="center"
      />

      <SectionContent columns={2} gap="xl" className="relative z-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <h3 className="text-heading-2 font-semibold text-text-primary mb-6">
            Building a Reliable Distribution Network
          </h3>
          <div className="space-y-5 text-text-secondary leading-relaxed">
            <p>
              A.M. Trading is developing a distribution network to serve professional food businesses.
              We are working with logistics partners to ensure products arrive in optimal condition.
            </p>
            <p>
              Specific delivery areas, schedules and service levels are being finalised and will be
              published on our Distribution page once confirmed.
            </p>
          </div>
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-border-light">
              <CheckCircle className="h-6 w-6 text-success flex-shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-body font-semibold text-text-primary">Network in Development</dt>
                <dd className="text-body-sm text-text-muted">Distribution coverage areas being finalised</dd>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-border-light">
              <CheckCircle className="h-6 w-6 text-success flex-shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-body font-semibold text-text-primary">Temperature-Controlled Logistics</dt>
                <dd className="text-body-sm text-text-muted">Ambient, chilled and frozen — integrity prioritised</dd>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-border-light">
              <CheckCircle className="h-6 w-6 text-success flex-shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-body font-semibold text-text-primary">Flexible Delivery Options</dt>
                <dd className="text-body-sm text-text-muted">Options being developed for various business needs</dd>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-border-light">
              <CheckCircle className="h-6 w-6 text-success flex-shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-body font-semibold text-text-primary">Partnership Approach</dt>
                <dd className="text-body-sm text-text-muted">Working with logistics partners for reliable service</dd>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          className="bg-surface-elevated rounded-2xl p-8 border border-border-light relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-5 pointer-events-none" aria-hidden="true" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                <Map className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <div>
                <dt className="text-heading-3 font-semibold text-text-primary">Interactive Map Coming Soon</dt>
                <dd className="text-body-sm text-text-muted">View confirmed coverage areas and delivery schedules</dd>
              </div>
            </div>
            <p className="text-body text-text-secondary mb-6">
              A detailed interactive distribution map will be available on our Distribution page.
              You&apos;ll be able to check confirmed coverage for your postcode, view delivery schedules
              and request a quote for your area once available.
            </p>
            <div className="flex items-center gap-3 pt-6 border-t border-border-light">
              <Truck className="h-5 w-5 text-text-muted" aria-hidden="true" />
              <MapPin className="h-5 w-5 text-text-muted" aria-hidden="true" />
              <DisplayText variant="body-sm" className="text-text-muted">
                Delivery enquiries: Contact us for your area
              </DisplayText>
            </div>
            <motion.div className="mt-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
                <a href="/distribution">View Distribution Details</a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </SectionContent>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
        className="mt-12 text-center"
      >
        <p className="text-body text-text-secondary mb-4">
          Need delivery to your area? Contact us to discuss coverage and schedules.
        </p>
        <Button variant="primary" size="lg" asChild className="inline-flex items-center gap-2">
          <a href="#contact">
            <span>Discuss Delivery</span>
          </a>
        </Button>
      </motion.div>
    </Section>
  );
}