import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
import Link from "next/link";

/**
 * Brands We Distribute — structure ready for confirmed partner data.
 * Names below come from the existing product catalogue (placeholder seed data),
 * NOT confirmed distribution agreements. Logos/wordmarks are typographic
 * placeholders only — replace with licensed partner assets once confirmed.
 * Do not imply exclusivity or authorised status without verification.
 */
const partnerPlaceholders = [
  { name: "Monin", category: "Syrups & Crushes" },
  { name: "Elle & Vire", category: "Cream & Dairy" },
  { name: "Wyke Farms", category: "Cheese" },
  { name: "Mutti", category: "Sauces" },
  { name: "Amul", category: "Ghee & Dairy Fats" },
  { name: "Renshaw", category: "Fondant & Bakery" },
];

export function BrandPartners() {
  return (
    <Section id="brand-partners" size="xl" background="surface" aria-labelledby="brands-heading">
      <SectionHeader
        label="Trusted Brands"
        title="Brands We Distribute"
        description="We supply products from respected food brands trusted by professional kitchens. Partner details pending business confirmation."
        align="center"
      />

      <SectionContent columns={3} gap="lg">
        {partnerPlaceholders.map((partner) => (
          <div
            key={partner.name}
            className="flex h-full flex-col items-center justify-center rounded-xl border border-border-light bg-white px-6 py-10 text-center shadow-[0_2px_12px_-6px_rgba(20,37,29,0.10)] transition-all duration-300 hover:border-accent/60 hover:shadow-[0_16px_32px_-16px_rgba(20,37,29,0.20)]"
          >
            {/* Typographic placeholder wordmark — replace with licensed logo assets */}
            <p className="font-display text-2xl font-semibold tracking-tight text-text-primary">
              {partner.name}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {partner.category}
            </p>
            <p className="mt-3 text-xs text-text-muted">
              Logo pending — Pending Business Confirmation
            </p>
          </div>
        ))}
      </SectionContent>

      <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-text-muted">
        Brand names shown for catalogue identification only. Wording does not
        imply exclusive distribution or authorised partnership status.{" "}
        <Link
          href="/contact"
          className="font-medium text-primary underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          Enquire about a brand
        </Link>
      </p>
    </Section>
  );
}
