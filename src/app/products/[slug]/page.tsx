import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ProductDetailClient } from "./ProductDetailClient";

/**
 * Escape a JSON string for safe embedding in an HTML <script> block.
 * JSON.stringify does not escape "<", so "</script>" in a field would
 * terminate the element (F25/F26). Replacing < with \u003c is lossless
 * for JSON consumers.
 */
function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/products/${slug}`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!res.ok) {
      return {
        title: "Product Not Found — A.M. Trading",
        description: "The requested product could not be found.",
        robots: { index: false, follow: false },
      };
    }
    const data = await res.json();
    const product = data?.data;
    if (!product?.name) {
      return {
        title: "Product Not Found — A.M. Trading",
        description: "The requested product could not be found.",
        robots: { index: false, follow: false },
      };
    }
    const brand = product.brand_name ? ` — ${product.brand_name}` : "";
    const title = `${product.name}${brand}`;
    const description =
      product.short_description ||
      product.description?.slice(0, 160) ||
      "Premium food products for professional kitchens.";
    const imageUrl = product.primary_image ? `${product.primary_image}?variant=large` : "/og-image.png";
    return {
      title,
      description,
      alternates: { canonical: `/products/${slug}` },
      robots: { index: true, follow: true },
      openGraph: {
        title,
        description,
        type: "website",
        url: `/products/${slug}`,
        siteName: "A.M. Trading",
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            alt: product.image_alt || product.name,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [imageUrl],
      },
    };
  } catch {
    return {
      title: "Product",
      description: "Premium food products for professional kitchens.",
      alternates: { canonical: `/products/${slug}` },
    };
  }
}

function buildProductJsonLd(product: Record<string, unknown>, slug: string) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://amtrading.example.com";
  const imageUrl = product.primary_image
    ? `${baseUrl}${String(product.primary_image)}?variant=large`
    : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: String(product.name || ""),
    description: String(product.short_description || product.description || ""),
    ...(imageUrl ? { image: imageUrl } : {}),
    ...(product.brand_name
      ? { brand: { "@type": "Brand", name: String(product.brand_name) } }
      : {}),
    url: `${baseUrl}/products/${slug}`,
    category: product.category_name ? String(product.category_name) : undefined,
  };
}

function buildBreadcrumbJsonLd(product: Record<string, unknown>, slug: string) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://amtrading.example.com";
  const items: Record<string, unknown>[] = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
    { "@type": "ListItem", position: 2, name: "Products", item: `${baseUrl}/products` },
  ];
  let pos = 3;
  if (product.category_slug) {
    items.push({
      "@type": "ListItem",
      position: pos++,
      name: String(product.category_name || product.category_slug),
      item: `${baseUrl}/products/category/${product.category_slug}`,
    });
  }
  items.push({
    "@type": "ListItem",
    position: pos,
    name: String(product.name || slug),
    item: `${baseUrl}/products/${slug}`,
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let product;
  let relatedProducts;

  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/products/${slug}`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store", // Force dynamic rendering
    });

    if (!response.ok) {
      if (response.status === 404) {
        notFound();
      }
      throw new Error("Failed to fetch product");
    }

    const data = await response.json();

    if (!data.success || !data.data) {
      notFound();
    }

    product = data.data;
    relatedProducts = data.data.relatedProducts || [];
  } catch (error) {
    console.error("Error fetching product:", error);
    notFound();
  }

  const productRecord = product as Record<string, unknown>;
  return (
    <Container size="xl">
      {/* JSON-LD structured data - safe: built from D1 fields, JSON.stringify escaped */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildProductJsonLd(productRecord, slug)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildBreadcrumbJsonLd(productRecord, slug)) }}
      />
      <section className="py-16 lg:py-24" aria-label="Product details">
        <ProductDetailClient product={product} relatedProducts={relatedProducts} />
      </section>
    </Container>
  );
}