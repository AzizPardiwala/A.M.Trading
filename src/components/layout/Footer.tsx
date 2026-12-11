import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Globe, Share2, Link as LinkIcon, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";

const footerLinks = {
  products: [
    { name: "All Products", href: "/products" },
    { name: "Syrups & Crushes", href: "/products?category=syrups" },
    { name: "Cream & Dairy", href: "/products?category=cream" },
    { name: "Cheese", href: "/products?category=cheese" },
    { name: "Sauces", href: "/products?category=sauces" },
    { name: "Frozen Foods", href: "/products?category=frozen" },
    { name: "Fondant & Bakery", href: "/products?category=fondant" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Who We Serve", href: "/who-we-serve" },
    { name: "Distribution", href: "/distribution" },
    { name: "Contact", href: "/contact" },
  ],
  support: [
    { name: "Wholesale Enquiries", href: "/contact" },
    { name: "Delivery Information", href: "/distribution" },
    { name: "Product Specifications", href: "/products" },
    { name: "Bulk Orders", href: "/contact" },
  ],
};

const socialLinks = [
  { icon: Globe, href: "https://facebook.com/amtrading", label: "Facebook" },
  { icon: Share2, href: "https://instagram.com/amtrading", label: "Instagram" },
  { icon: Users, href: "https://linkedin.com/company/amtrading", label: "LinkedIn" },
  { icon: LinkIcon, href: "https://twitter.com/amtrading", label: "Twitter" },
];

const contactInfo = [
  { icon: Phone, text: "+44 0000 000000", href: "tel:+440000000000" },
  { icon: Mail, text: "info@amtrading.example.com", href: "mailto:info@amtrading.example.com" },
  { icon: MapPin, text: "Address: Pending Business Confirmation", href: "/contact" },
  { icon: MessageCircle, text: "WhatsApp Enquiry", href: "https://wa.me/440000000000" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-text-inverse" role="contentinfo">
      <Container size="xl">
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link
                href="/"
                className="flex items-center gap-2 text-heading-2 font-semibold mb-6 hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded-md"
                aria-label="A.M. Trading - Home"
              >
                <span className="text-accent">A.M.</span>
                <span>Trading</span>
              </Link>
              <p className="text-body text-text-inverse/80 mb-6 leading-relaxed">
                Family-owned food products wholesaler supplying premium ingredients
              to professional kitchens.
              </p>
              <div className="flex gap-4">
                {socialLinks.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="text-text-inverse/60 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded-full p-1"
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Products */}
            <nav aria-label="Products">
              <h3 className="text-heading-3 font-semibold mb-4">Products</h3>
              <ul className="space-y-3">
                {footerLinks.products.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-body text-text-inverse/80 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Company */}
            <nav aria-label="Company">
              <h3 className="text-heading-3 font-semibold mb-4">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-body text-text-inverse/80 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Support */}
            <nav aria-label="Support">
              <h3 className="text-heading-3 font-semibold mb-4">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-body text-text-inverse/80 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <address className="not-italic" aria-label="Contact information">
              <h3 className="text-heading-3 font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-3">
                {contactInfo.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.href}
                      className="flex items-center gap-3 text-body text-text-inverse/80 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                      <span>{item.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </address>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 lg:mt-16 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-body-sm text-text-inverse/60">
                © {new Date().getFullYear()} A.M. Trading. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-body-sm text-text-inverse/60">
                <Link
                  href="/privacy"
                  className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/cookies"
                  className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}