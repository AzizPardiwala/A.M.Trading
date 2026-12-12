import { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/lib/categories";

function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}
import { CategoryContentClient } from "./CategoryContentClient";

export async function generateStaticParams() {
  return [
    { slug: "syrups" },
    { slug: "cream" },
    { slug: "cheese" },
    { slug: "sauces" },
    { slug: "frozen" },
    { slug: "ghee" },
    { slug: "fondant" },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${category.name} — Product Category`;
  const description = category.description;
  return {
    title,
    description,
    alternates: {
      canonical: `/products/category/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/products/category/${slug}`,
      siteName: "A.M. Trading",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${category.name} — A.M. Trading`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const relatedCategories = categories.filter((c) => c.slug !== slug).slice(0, 3);

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://amtrading.example.com";
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${baseUrl}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${baseUrl}/products/category/${slug}`,
      },
    ],
  };

  return (
    <>
      {/* JSON-LD structured data - safe: built from static category data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <CategoryContentClient category={category} relatedCategories={relatedCategories} />
    </>
  );
}
