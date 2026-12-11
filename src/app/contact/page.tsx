import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us — A.M. Trading",
  description: "Contact A.M. Trading for wholesale food distribution enquiries. Phone, WhatsApp, email and contact form.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us — A.M. Trading",
    description: "Contact A.M. Trading for wholesale food distribution enquiries. Phone, WhatsApp, email and contact form.",
    type: "website",
    url: "/contact",
    siteName: "A.M. Trading",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact A.M. Trading — Wholesale Food Distribution",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — A.M. Trading",
    description: "Contact A.M. Trading for wholesale food distribution enquiries. Phone, WhatsApp, email and contact form.",
    images: ["/og-image.png"],
  },
};

const contactChannels = [
  { icon: Phone, title: "Phone", value: "Pending confirmation", href: "tel:+440000000000" },
  { icon: Mail, title: "Email", value: "Pending confirmation", href: "mailto:info@amtrading.example.com" },
  { icon: MessageCircle, title: "WhatsApp", value: "Pending configuration", href: "https://wa.me/440000000000" },
  { icon: MapPin, title: "Address", value: "Pending confirmation", href: "/distribution" },
  { icon: Clock, title: "Hours", value: "Pending confirmation", href: "/contact" },
];

export default function ContactPage() {
  return (
    <Container size="xl">
      <section className="py-14 lg:py-20" aria-labelledby="contact-heading">
        <SectionHeader
          label="Get in Touch"
          title="Contact A.M. Trading"
          description="Send a wholesale enquiry — we reply personally with pricing and availability."
          align="center"
          className="mb-10"
        />

        {/* Compact contact strip */}
        <ul className="mx-auto mb-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-label="Contact channels">
          {contactChannels.map((item) => (
            <li key={item.title}>
              <a
                href={item.href}
                className="flex h-full flex-col items-center gap-1.5 rounded-xl border border-border-light bg-white px-3 py-4 text-center shadow-[0_2px_10px_-6px_rgba(20,37,29,0.12)] transition-all hover:border-accent/60 hover:shadow-[0_14px_28px_-12px_rgba(20,37,29,0.20)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="text-sm font-semibold text-text-primary">{item.title}</span>
                <span className="text-xs text-text-muted">{item.value}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Form-first layout */}
        <div className="mx-auto max-w-3xl">
          <ContactForm />
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-relaxed text-text-muted">
          Prefer to talk first? Use the form and we’ll call you back. Delivery areas and map data are pending business confirmation.
        </p>
      </section>
    </Container>
  );
}
