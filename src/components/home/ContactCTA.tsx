"use client";

import { MessageCircle, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import { motion } from "framer-motion";

export function ContactCTA() {
  return (
    <Section id="contact" size="xl" background="primary" className="relative text-text-inverse">

      <SectionHeader
        label="Get in Touch"
        title="Ready to Discuss Your Wholesale Needs?"
        description="Contact details below are placeholders pending business confirmation. Use the form to submit your enquiry."
        align="center"
      />

      <SectionContent columns={2} gap="xl" className="relative z-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <h3 className="text-heading-2 font-semibold mb-6">Start Your Enquiry</h3>
          <div className="space-y-5">
            <p className="text-body text-text-inverse/80 leading-relaxed">
              Whether you need a single product or a full bulk order, our team is here to help.
              We&apos;ll discuss your requirements, provide samples where appropriate, and give you
              competitive wholesale pricing.
            </p>
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 flex-shrink-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-body font-semibold">Call Us</dt>
                  <dd className="text-body-sm opacity-60">[Phone number — Pending Business Confirmation]</dd>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 flex-shrink-0">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-body font-semibold">Email</dt>
                  <dd className="text-body-sm opacity-60">[Email — Pending Business Confirmation]</dd>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 flex-shrink-0">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-body font-semibold">WhatsApp</dt>
                  <dd className="text-body-sm opacity-60">[WhatsApp — Pending Business Confirmation]</dd>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 flex-shrink-0">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-body font-semibold">Location</dt>
                  <dd className="text-body-sm opacity-60">[Address — Pending Business Confirmation]</dd>
                </div>
              </div>
            </div>
            <p className="text-body-sm text-white/50 mt-4">
              Contact details above are placeholders pending business confirmation.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm"
        >
          <h3 className="text-heading-3 font-semibold mb-6">Submit an Enquiry</h3>
          <form className="space-y-5" onSubmit={(e) => {
            e.preventDefault();
            alert("Enquiry form submission not yet connected to backend. This is a development placeholder.");
          }}>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-body-sm font-medium">Your Name *</span>
                <input
                  type="text"
                  required
                  className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-text-inverse placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                  placeholder="John Smith"
                  aria-required="true"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-body-sm font-medium">Business Name *</span>
                <input
                  type="text"
                  required
                  className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-text-inverse placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                  placeholder="Smith&apos;s Bakery"
                  aria-required="true"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="text-body-sm font-medium">Email *</span>
              <input
                type="email"
                required
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-text-inverse placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                placeholder="john@smithsbakery.co.uk"
                aria-required="true"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-body-sm font-medium">Phone / WhatsApp</span>
              <input
                type="tel"
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-text-inverse placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                placeholder="+44 7xxx xxxxxx"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-body-sm font-medium">Product Interests</span>
              <select
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-text-inverse focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors appearance-none bg-no-repeat bg-right pr-10"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='white'%3E%3Cpath d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'/%3E%3C/svg%3E")`,
                  backgroundPosition: "right 0.75rem center",
                  backgroundSize: "1.25rem",
                }}
              >
                <option value="">Select product categories...</option>
                <option value="syrups">Syrups & Crushes</option>
                <option value="cream">Cream & Dairy</option>
                <option value="cheese">Cheese</option>
                <option value="sauces">Sauces</option>
                <option value="frozen">Frozen Foods</option>
                <option value="ghee">Ghee & Dairy</option>
                <option value="fondant">Fondant & Bakery</option>
                <option value="multiple">Multiple Categories</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-body-sm font-medium">Message</span>
              <textarea
                rows={4}
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-text-inverse placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors resize-none"
                placeholder="Tell us about your requirements, volumes, delivery location..."
              />
            </label>
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              type="submit"
            >
              <span className="flex items-center justify-center gap-2">
                Submit Enquiry
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Button>
            <p className="text-body-sm text-center text-white/50">
              This is a development placeholder. Form submission is not yet connected to a backend.
            </p>
          </form>
        </motion.div>
      </SectionContent>

      {/* Link to full contact page */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
        className="mt-12 text-center"
      >
        <p className="text-body text-white/70 mb-4">
          Need more details? Visit our full contact page for complete information.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-3 border-2 border-white/30 text-white font-medium rounded-lg transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        >
          View Full Contact Page <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </motion.div>
    </Section>
  );
}