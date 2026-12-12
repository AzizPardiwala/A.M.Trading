import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeader, SectionContent } from "@/components/ui/Section";
import { DistributionMap } from "@/components/distribution/DistributionMap";
import { DistributionInfo } from "@/components/distribution/DistributionInfo";
import { getDistributionAreas, type DistributionArea } from "@/lib/distribution";
import { motion } from "framer-motion";

export const metadata: Metadata = {
  title: "Distribution & Delivery — A.M. Trading",
  description: "View A.M. Trading's confirmed delivery areas on our interactive map. Delivery schedules, minimum orders and coverage details — all pending business confirmation.",
  alternates: {
    canonical: "/distribution",
  },
  openGraph: {
    title: "Distribution & Delivery — A.M. Trading",
    description: "View A.M. Trading's confirmed delivery areas on our interactive map. Delivery schedules, minimum orders and coverage details — all pending business confirmation.",
    type: "website",
    url: "/distribution",
    siteName: "A.M. Trading",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A.M. Trading — Distribution & Delivery Areas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Distribution & Delivery — A.M. Trading",
    description: "View A.M. Trading's confirmed delivery areas on our interactive map. Delivery schedules, minimum orders and coverage details — all pending business confirmation.",
    images: ["/og-image.png"],
  },
};

export default async function DistributionPage() {
  let areas: DistributionArea[] = [];
  let dbError = false;

  try {
    areas = await getDistributionAreas();
  } catch {
    dbError = true;
  }

  return (
    <Container size="xl">
      <section className="py-16 lg:py-24" aria-labelledby="distribution-heading">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <SectionHeader
            label="Our Reach"
            title="Distribution & Delivery"
            description="Confirmed delivery areas and service information. All data subject to business confirmation."
            align="center"
            className="mb-16"
          />
        </motion.header>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="mb-16"
        >
          <SectionContent columns={1} gap="xl">
            <div className="bg-surface-elevated rounded-2xl p-6 border border-border-light">
              <h3 className="text-heading-2 font-semibold text-text-primary mb-4">Interactive Distribution Map</h3>
              {dbError ? (
                <p className="text-body text-text-secondary mb-6 text-warning">
                  Unable to load delivery areas from database. Please try again later or contact us for delivery information.
                </p>
              ) : areas.length > 0 ? (
                <p className="text-body text-text-secondary mb-6">
                  The map below displays <strong>only confirmed</strong> delivery areas.
                  No speculative coverage or invented zones are shown.
                </p>
              ) : (
                <p className="text-body text-text-secondary mb-6">
                  No confirmed delivery areas have been configured yet.
                  <span className="text-warning font-medium"> (Pending Business Confirmation)</span>
                </p>
              )}
              <DistributionMap areas={areas} />
            </div>
          </SectionContent>
        </motion.div>

        {/* Delivery Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <SectionContent columns={1} gap="xl">
            <DistributionInfo />
          </SectionContent>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="mt-16 text-center"
        >
          <p className="text-body text-text-secondary mb-4">
            Need delivery to your area? Contact us to discuss coverage and schedules.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-text-inverse font-medium rounded-lg transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
          >
            Discuss Delivery Needs
          </a>
        </motion.div>
      </section>
    </Container>
  );
}