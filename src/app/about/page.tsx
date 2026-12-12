import { Metadata } from "next";
import { AboutPageClient } from "./AboutPageClient";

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

export default function AboutPage() {
  return <AboutPageClient />;
}