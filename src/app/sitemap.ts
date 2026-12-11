import type { MetadataRoute } from "next";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { categories } from "@/lib/categories";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://amtrading.example.com";
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/products`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/who-we-serve`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/distribution`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/products/category/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  let productPages: MetadataRoute.Sitemap = [];
  try {
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;
    if (DB) {
      const result = await DB.prepare(
        `SELECT slug FROM products WHERE active = 1 ORDER BY name ASC`
      ).all<{ slug: string }>();
      productPages = (result.results || []).map((row) => ({
        url: `${baseUrl}/products/${row.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }));
    }
  } catch (error) {
    console.warn("Sitemap: product fetch failed, serving static pages only:", error);
  }

  return [...staticPages, ...categoryPages, ...productPages];
}
