import { Metadata } from "next";
import { WhoWeServePageClient } from "./WhoWeServePageClient";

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

export default function WhoWeServePage() {
  return <WhoWeServePageClient />;
}