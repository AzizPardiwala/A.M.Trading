import { Metadata } from "next";
import { DistributionPageClient } from "./DistributionPageClient";
import { getDistributionAreas, type DistributionArea } from "@/lib/distribution";

export const metadata: Metadata = {
  title: "Distribution & Delivery — A.M. Trading",
  description: "View A.M. Trading's confirmed delivery areas on our interactive map. Delivery schedules, minimum orders and coverage details — all pending business confirmation.",
  alternates: {
    canonical: "/distribution",
  },
  openGraph: {
    title: "Distribution & Delivery — A.M. Trading",
    description: "View A.M. Trading's confirmed delivery areas on our interactive map. Delivery schedules, minimum orders and coverage details — all pending business confirmation.",
    type: "website",
    url: "/distribution",
    siteName: "A.M. Trading",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A.M. Trading — Distribution & Delivery Areas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Distribution & Delivery — A.M. Trading",
    description: "View A.M. Trading's confirmed delivery areas on our interactive map. Delivery schedules, minimum orders and coverage details — all pending business confirmation.",
    images: ["/og-image.png"],
  },
};

export default async function DistributionPage() {
  let areas: DistributionArea[] = [];
  let dbError = false;

  try {
    areas = await getDistributionAreas();
  } catch {
    dbError = true;
  }

  return <DistributionPageClient areas={areas} dbError={dbError} />;
}