"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useBulkEnquiry } from "@/lib/bulk-enquiry";
import { Logo } from "@/components/brand/Logo";

const navigation = [
  { name: "What We Sell", href: "#what-we-sell" },
  { name: "Trusted Brands", href: "#brand-partners" },
  { name: "About", href: "#about" },
  { name: "Who We Serve", href: "#who-we-serve" },
  { name: "Distribution", href: "#distribution" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems, openPanel } = useBulkEnquiry();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[300] transition-shadow duration-300 ${
        isScrolled
          ? "bg-white shadow-[0_1px_0_0_rgba(20,37,29,0.08),0_12px_32px_-16px_rgba(20,37,29,0.18)]"
          : "bg-white"
      } border-b border-border-light`}
      role="banner"
    >
      <Container size="xl">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Logo />

          {/* Desktop navigation */}
          <nav className="hidden lg:block" role="navigation" aria-label="Main navigation">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="rounded-md px-3 py-2 text-[15px] font-medium text-text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={openPanel}
                aria-label={`Open bulk enquiry (${totalItems} item${totalItems !== 1 ? "s" : ""})`}
                className="inline-flex items-center gap-2 rounded-full border border-border-medium bg-white px-3.5 py-2 text-sm font-medium text-primary transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span>Bulk List</span>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-semibold text-text-on-accent">
                  {totalItems}
                </span>
              </button>
            )}
            <Button variant="primary" size="md" asChild>
              <Link href="/contact">Wholesale Enquiry</Link>
            </Button>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-1 lg:hidden">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={openPanel}
                aria-label={`Open bulk enquiry (${totalItems} item${totalItems !== 1 ? "s" : ""})`}
                className="relative rounded-full p-2.5 text-primary transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-text-on-accent">
                  {totalItems}
                </span>
              </button>
            )}
            <button
              type="button"
              className="rounded-lg p-2.5 text-text-primary transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="border-t border-border-light py-4 lg:hidden"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <ul className="flex flex-col gap-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-text-primary transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Button variant="primary" className="w-full" asChild>
                  <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                    Wholesale Enquiry
                  </Link>
                </Button>
                <p className="mt-3 px-3 text-sm text-text-muted">
                  Contact details pending business confirmation.
                </p>
              </li>
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}
