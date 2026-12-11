import { Metadata } from "next";
import { CatalogueClient } from "./CatalogueClient";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description: "Browse A.M. Trading's comprehensive range of premium food products for professional kitchens.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Product Catalogue | A.M. Trading",
    description: "Browse A.M. Trading's comprehensive range of premium food products for professional kitchens.",
    type: "website",
    url: "/products",
    siteName: "A.M. Trading",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A.M. Trading Product Catalogue",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Catalogue | A.M. Trading",
    description: "Browse A.M. Trading's comprehensive range of premium food products for professional kitchens.",
    images: ["/og-image.png"],
  },
};

export default function ProductsCataloguePage() {
  return <CatalogueClient />;
}
