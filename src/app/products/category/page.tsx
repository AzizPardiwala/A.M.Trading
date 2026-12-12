import { Metadata } from "next";
import { categories, Category } from "@/lib/categories";
import { CategoryGridClient } from "./CategoryGridClient";

export const metadata: Metadata = {
  title: "Product Categories",
  description: "Browse A.M. Trading's product categories for professional kitchens.",
  alternates: {
    canonical: "/products/category",
  },
  openGraph: {
    title: "Product Categories | A.M. Trading",
    description: "Explore our product categories for professional kitchens.",
    type: "website",
    url: "/products/category",
    siteName: "A.M. Trading",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A.M. Trading Product Categories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Categories | A.M. Trading",
    description: "Explore our product categories for professional kitchens.",
    images: ["/og-image.png"],
  },
};

export default function CategoryIndexPage() {
  return <CategoryGridClient categories={categories} />;
}