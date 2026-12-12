import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BulkEnquiryProvider } from "@/lib/bulk-enquiry";
import { BulkEnquiryPanel } from "@/components/bulk/BulkEnquiryPanel";
import "./globals.css";

// Nonce-based CSP (src/proxy.ts) requires per-request rendering so Next.js
// can stamp the nonce onto framework/inline scripts. Static prerendering
// would ship scripts without nonces, which the CSP then blocks (blank page).
export const dynamic = "force-dynamic";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14251D",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://amtrading.example.com"),
  title: {
    default: "A.M. Trading — Wholesale Food Distribution",
    template: "%s | A.M. Trading",
  },
  description: "A.M. Trading is a family-owned food products wholesaler supplying premium syrups, cream, cheese, sauces, frozen foods, ghee, fondant and bakery ingredients to bakeries, cafes, restaurants, hotels and catering businesses.",
  keywords: [
    "food wholesale",
    "food distribution",
    "bakery ingredients",
    "food products supplier",
    "catering supplies",
    "restaurant food supplier",
    "hotel food supplier",
  ],
  authors: [{ name: "A.M. Trading" }],
  creator: "A.M. Trading",
  publisher: "A.M. Trading",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "A.M. Trading",
    title: "A.M. Trading — Wholesale Food Distribution",
    description: "Family-owned food products wholesaler supplying premium ingredients to bakeries, cafes, restaurants, hotels and catering businesses.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A.M. Trading — Premium Food Distribution",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A.M. Trading — Wholesale Food Distribution",
    description: "Premium food products for professional kitchens.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "A.M. Trading",
  description:
    "Family-owned food products wholesaler supplying premium ingredients to bakeries, cafes, restaurants, hotels and catering businesses.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://amtrading.example.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${dmSans.variable} h-full antialiased`} data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* JSON-LD Organization schema - safe: static server-side constant */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-text-primary">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <BulkEnquiryProvider>
          <Header />
          <main id="main-content" className="flex-1 pt-16 lg:pt-20">
            {children}
          </main>
          <Footer />
          <BulkEnquiryPanel />
        </BulkEnquiryProvider>
      </body>
    </html>
  );
}