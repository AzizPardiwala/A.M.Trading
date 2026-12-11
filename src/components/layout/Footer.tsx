import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/brand/Logo";

const categoryLinks = [
  { name: "All Products", href: "/products" },
  { name: "Syrups & Crushes", href: "/products/category/syrups" },
  { name: "Cream & Dairy", href: "/products/category/cream" },
  { name: "Cheese", href: "/products/category/cheese" },
  { name: "Sauces", href: "/products/category/sauces" },
  { name: "Frozen Foods", href: "/products/category/frozen" },
  { name: "Fondant & Bakery", href: "/products/category/fondant" },
];

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Who We Serve", href: "/who-we-serve" },
  { name: "Distribution & Delivery", href: "/distribution" },
  { name: "Product Catalogue", href: "/products" },
  { name: "Contact & Enquiries", href: "/contact" },
];

const supportLinks = [
  { name: "How to Enquire", href: "/contact" },
  { name: "Delivery Information", href: "/distribution" },
  { name: "Product Specifications", href: "/products" },
  { name: "Bulk Enquiries", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-text-inverse" role="contentinfo">
      <Container size="xl">
        <div className="py-14 lg:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-4">
              <Logo variant="dark" />
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/70">
                Family-owned wholesale distributors of premium food ingredients
                for bakeries, cafés, restaurants, hotels and catering businesses.
              </p>
              <p className="mt-5 text-sm text-white/50">
                Contact details pending business confirmation.
              </p>
            </div>

            {/* Products */}
            <nav aria-label="Products" className="lg:col-span-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Products
              </h3>
              <ul className="mt-5 space-y-3">
                {categoryLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-[15px] text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Company */}
            <nav aria-label="Company" className="lg:col-span-2">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Company
              </h3>
              <ul className="mt-5 space-y-3">
                {companyLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-[15px] text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Support */}
            <nav aria-label="Support" className="lg:col-span-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Support
              </h3>
              <ul className="mt-5 space-y-3">
                {supportLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-[15px] text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-white/50">
                Wholesale enquiries are handled personally. No online ordering
                or payment — pricing and availability confirmed on enquiry.
              </p>
            </nav>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 md:flex-row md:items-center">
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} A.M. Trading. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/50">
              <span>Social links pending confirmed accounts.</span>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
