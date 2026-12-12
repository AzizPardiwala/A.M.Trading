import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionContent } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CheckCircle, Package, Truck, Shield } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export const metadata: Metadata = {
  title: "About A.M. Trading — Family-Owned Food Wholesaler",
  description: "A.M. Trading is a family-owned food products wholesaler supplying premium ingredients to bakeries, cafes, restaurants, hotels and catering businesses.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About A.M. Trading — Family-Owned Food Wholesaler",
    description: "A.M. Trading is a family-owned food products wholesaler supplying premium ingredients to bakeries, cafes, restaurants, hotels and catering businesses.",
    type: "website",
    url: "/about",
    siteName: "A.M. Trading",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A.M. Trading — Family-Owned Food Wholesaler",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About A.M. Trading — Family-Owned Food Wholesaler",
    description: "A.M. Trading is a family-owned food products wholesaler supplying premium ingredients to bakeries, cafes, restaurants, hotels and catering businesses.",
    images: ["/og-image.png"],
  },
};

const values = [
  { icon: CheckCircle, title: "Quality First", text: "We supply quality-focused products from trusted brands." },
  { icon: Truck, title: "Reliability", text: "Consistent supply and dependable service for professional kitchens." },
  { icon: Shield, title: "Relationships", text: "Long-term partnerships built on trust and understanding." },
  { icon: Package, title: "Expertise", text: "Deep knowledge of professional kitchen requirements." },
];

export default function AboutPage() {
  return (
    <Container size="xl">
      <section className="py-16 lg:py-24" aria-labelledby="about-heading">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-medium text-accent bg-accent/10 rounded-full mb-4">
            Our Story
          </span>
          <h1 id="about-heading" className="text-display font-semibold text-text-primary mb-6">
            About A.M. Trading
          </h1>
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
            A family-owned food products wholesaler supplying premium ingredients to professional kitchens.
          </p>
        </motion.header>

        <SectionContent columns={2} gap="xl" className="items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="space-y-5 text-text-secondary leading-relaxed"
          >
            <p>
              A.M. Trading is a family-owned food products wholesale and distribution business.
              We supply a comprehensive range of products including syrups, cream, cheese, sauces,
              frozen foods, ghee, fondant and bakery ingredients.
            </p>
            <p>
              Our focus is on supplying professional kitchens with consistent quality and
              reliable service. We work with trusted brands to offer a portfolio suited to
              commercial food businesses.
            </p>
            <p className="text-body-sm text-text-muted">
              Additional company details — Pending Business Confirmation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="bg-surface-elevated rounded-2xl p-8 border border-border-light space-y-5"
          >
            <h2 className="text-heading-3 font-semibold text-text-primary">Our Values</h2>
            {values.map((v, index) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                className="flex items-start gap-3"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent flex-shrink-0" aria-hidden="true">
                  <v.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-body font-semibold text-text-primary">{v.title}</p>
                  <p className="text-body-sm text-text-muted mt-0.5">{v.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </SectionContent>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="mt-12 text-center"
        >
          <Button variant="primary" size="lg" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </motion.div>
      </section>
    </Container>
  );
}