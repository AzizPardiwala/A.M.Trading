import { Metadata } from "next";
import { ContactPageClient } from "./ContactPageClient";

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

export default function ContactPage() {
  return <ContactPageClient />;
}