"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Mail, MapPin, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useBulkEnquiry } from "@/lib/bulk-enquiry";

const navigation = [
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Who We Serve", href: "/who-we-serve" },
  { name: "Distribution", href: "/distribution" },
  { name: "Contact", href: "/contact" },
];

const contactInfo = [
  { icon: Phone, text: "+44 0000 000000", href: "tel:+440000000000" },
  { icon: Mail, text: "info@amtrading.example.com", href: "mailto:info@amtrading.example.com" },
  { icon: MapPin, text: "Address: Pending Business Confirmation", href: "/contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems, openPanel } = useBulkEnquiry();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-sticky
        bg-white/95 backdrop-blur-sm border-b border-border-light
        transition-all duration-300
        ${isScrolled ? "shadow-md" : ""}
      `}
      role="banner"
    >
      <Container size="xl">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-heading-2 font-semibold text-text-primary hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md"
            aria-label="A.M. Trading - Home"
          >
            <span className="text-primary">A.M.</span>
            <span className="text-text-primary">Trading</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" role="navigation" aria-label="Main navigation">
            <ul className="flex items-center gap-6">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-body font-medium text-text-secondary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md px-2 py-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-4 text-body-sm text-text-muted">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-1.5 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md px-2 py-1"
                >
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.text}</span>
                </a>
              ))}
            </div>

            {/* Bulk Enquiry Toggle */}
            {totalItems > 0 && (
              <Button
                variant="outline"
                size="md"
                className="flex items-center gap-2"
                onClick={openPanel}
                aria-label={`Open bulk enquiry (${totalItems} item${totalItems !== 1 ? "s" : ""})`}
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Bulk List</span>
                <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-medium text-primary bg-primary/10 rounded-full">
                  {totalItems}
                </span>
              </Button>
            )}

            <Button variant="primary" size="md" asChild>
              <Link href="/contact">Enquire Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg text-text-primary hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden py-4 border-t border-border-light animate-slide-down"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <ul className="flex flex-col gap-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="block px-4 py-3 text-body font-medium text-text-secondary hover:text-primary hover:bg-surface transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="pt-4 border-t border-border-light">
                <div className="flex flex-col gap-3">
                  {contactInfo.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-2 text-body-sm text-text-secondary hover:text-primary transition-colors rounded-lg"
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                      <span>{item.text}</span>
                    </a>
                  ))}
                  <Button variant="primary" className="w-full" asChild>
                    <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                      Enquire Now
                    </Link>
                  </Button>
                </div>
              </li>
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}