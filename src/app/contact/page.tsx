import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionContent } from "@/components/ui/Section";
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

const contactInfo = [
  { icon: Phone, title: "Phone", value: "[Phone number — Pending Business Confirmation]", href: "tel:+440000000000" },
  { icon: Mail, title: "Email", value: "[Email — Pending Business Confirmation]", href: "mailto:info@amtrading.example.com" },
  { icon: MessageCircle, title: "WhatsApp", value: "[WhatsApp — Pending Business Confirmation]", href: "https://wa.me/440000000000" },
  { icon: MapPin, title: "Address", value: "[Address — Pending Business Confirmation]", href: "/distribution" },
];

const businessHours = [
  { days: "Monday – Friday", hours: "[Hours — Pending Business Confirmation]" },
  { days: "Saturday", hours: "[Hours — Pending Business Confirmation]" },
  { icon: Clock, days: "Sunday", hours: "[Hours — Pending Business Confirmation]" },
];

export default function ContactPage() {
  return (
    <Container size="xl">
      <section className="py-16 lg:py-24" aria-labelledby="contact-heading">
        <SectionHeader
          label="Get in Touch"
          title="Contact A.M. Trading"
          description="Submit a wholesale enquiry, request a callback, or reach us directly. All contact details are pending business confirmation."
          align="center"
          className="mb-16"
        />

        {/* Contact Details & Form */}
        <SectionContent columns={2} gap="xl" className="mb-16 items-start">
          <div>
            <h3 className="text-heading-2 font-semibold text-text-primary mb-6">Start Your Enquiry</h3>
            <div className="space-y-5 text-text-secondary leading-relaxed">
              <p>
                Whether you need a single product or a full bulk order, our team is here to help.
                We&apos;ll discuss your requirements, provide samples where appropriate, and give you
                competitive wholesale pricing.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-border-light mt-8">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border-light flex-shrink-0">
                    <item.icon className="h-5 w-5 text-text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-body font-semibold text-text-primary">{item.title}</dt>
                    <dd className="text-body-sm text-text-muted">
                      <a href={item.href} className="hover:text-accent transition-colors underline-offset-2 hover:underline">
                        {item.value}
                      </a>
                    </dd>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-body-sm text-text-muted mt-4">
              Contact details above are placeholders pending business confirmation.
            </p>
          </div>

          <div className="bg-surface-elevated rounded-2xl p-8 border border-border-light">
            <h3 className="text-heading-3 font-semibold text-text-primary mb-6">Submit an Enquiry</h3>
            <ContactForm />
          </div>
        </SectionContent>

        {/* Business Hours */}
        <SectionContent columns={3} gap="xl" className="mb-16">
          <div className="bg-surface-elevated rounded-2xl p-6 border border-border-light text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto mb-4">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-heading-3 font-semibold text-text-primary mb-3">Business Hours</h3>
            <dl className="space-y-2 text-text-secondary">
              {businessHours.map((item, index) => (
                <div key={index} className="flex justify-center gap-4">
                  <dt className="font-medium">{item.days}</dt>
                  <dd className="text-text-muted">{item.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="text-body-sm text-text-muted mt-4">
              Hours are pending business confirmation.
            </p>
          </div>

          {/* WhatsApp CTA */}
          <div className="bg-surface-elevated rounded-2xl p-6 border border-border-light text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mx-auto mb-4">
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-heading-3 font-semibold text-text-primary mb-3">Quick WhatsApp Enquiry</h3>
            <p className="text-body text-text-secondary mb-4">
              Prefer to chat on WhatsApp? Click below to open a pre-filled message.
            </p>
            <button
              type="button"
              className="w-full sm:w-auto inline-flex items-center gap-2 px-6 py-3 border-2 border-border-light text-text-muted font-medium rounded-lg cursor-not-allowed"
              disabled
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>WhatsApp — Pending Configuration</span>
            </button>
            <p className="text-body-sm text-text-muted mt-3">
              WhatsApp number is pending business confirmation.
            </p>
          </div>

          {/* Map Link */}
          <div className="bg-surface-elevated rounded-2xl p-6 border border-border-light text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto mb-4">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-heading-3 font-semibold text-text-primary mb-3">Find Us</h3>
            <p className="text-body text-text-secondary mb-4">
              View our distribution map and confirmed delivery areas.
            </p>
            <a
              href="/distribution"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-medium rounded-lg transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <span>View Distribution Map</span>
            </a>
            <p className="text-body-sm text-text-muted mt-4">
              Address and map data are pending business confirmation.
            </p>
          </div>
        </SectionContent>

        {/* CTA Section */}
        <div className="text-center">
          <p className="text-body text-text-secondary mb-4">
            Still have questions? Use the form above or reach out directly via WhatsApp or phone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              className="w-full sm:w-auto inline-flex items-center gap-2 px-8 py-3 border-2 border-border-light text-text-muted font-medium rounded-lg cursor-not-allowed"
              disabled
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>WhatsApp — Pending Configuration</span>
            </button>
            <a
              href="tel:+440000000000"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary font-medium rounded-lg transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </section>
    </Container>
  );
}