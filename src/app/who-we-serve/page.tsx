import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionContent } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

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

const customerTypes = [
  { id: "bakeries", name: "Bakeries", icon: "🍞", description: "Syrups, fondant, cream, frozen fruits and bakery ingredients for daily production." },
  { id: "cafes", name: "Cafés", icon: "☕", description: "Coffee syrups, dairy, sauces and frozen treats for specialty drinks and light bites." },
  { id: "restaurants", name: "Restaurants", icon: "🍽️", description: "Cheese, sauces, frozen ingredients and premium dairy for professional kitchens." },
  { id: "hotels", name: "Hotels", icon: "🏨", description: "Bulk dairy, frozen foods, breakfast ingredients and catering supplies at scale." },
  { id: "catering", name: "Catering", icon: "🚚", description: "Bulk ingredients, frozen foods, sauces and dairy for events and functions." },
  { id: "retailers", name: "Food Retailers", icon: "🏪", description: "Wholesale supply of premium branded products for resale." },
];

export default function WhoWeServePage() {
  return (
    <Container size="xl">
      <section className="py-16 lg:py-24" aria-labelledby="serve-heading">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 text-xs font-medium text-accent bg-accent/10 rounded-full mb-4">
            Our Customers
          </span>
          <h1 id="serve-heading" className="text-display font-semibold text-text-primary mb-6">
            Who We Serve
          </h1>
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
            We supply professional food businesses with a comprehensive range of premium products.
          </p>
        </header>

        <SectionContent columns={3} gap="lg">
          {customerTypes.map((type) => (
            <div
              key={type.id}
              className="bg-surface-elevated rounded-2xl p-8 border border-border-light text-center hover:border-accent/50 hover:shadow-xl transition-all duration-500"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface mb-6 text-4xl" aria-hidden="true">
                {type.icon}
              </div>
              <h2 className="text-heading-3 font-semibold text-text-primary mb-3">{type.name}</h2>
              <p className="text-body-sm text-text-muted leading-relaxed">{type.description}</p>
            </div>
          ))}
        </SectionContent>

        <div className="mt-12 text-center">
          <Button variant="primary" size="lg" asChild>
            <Link href="/contact">Enquire About Wholesale</Link>
          </Button>
        </div>
      </section>
    </Container>
  );
}