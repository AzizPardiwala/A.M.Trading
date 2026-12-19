"use client";

import { Truck, Clock, MapPin, Phone, Mail, CheckCircle, AlertCircle, Store, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

interface DeliveryInfoItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  status: "confirmed" | "pending" | "unavailable";
}

export function DistributionInfo() {
  const deliveryInfo: DeliveryInfoItem[] = [
    {
      icon: <Truck className="h-6 w-6" aria-hidden="true" />,
      title: "Temperature-Controlled Logistics",
      description: "Ambient, chilled and frozen products transported with temperature integrity maintained throughout delivery.",
      status: "pending",
    },
    {
      icon: <Clock className="h-6 w-6" aria-hidden="true" />,
      title: "Delivery Schedules",
      description: "Regular delivery windows and lead times to be confirmed per area. Express options under review.",
      status: "pending",
    },
    {
      icon: <MapPin className="h-6 w-6" aria-hidden="true" />,
      title: "Coverage Areas",
      description: "Specific postcodes and regions served. Interactive map shows confirmed areas only — no speculative coverage.",
      status: "pending",
    },
    {
      icon: <CheckCircle className="h-6 w-6" aria-hidden="true" />,
      title: "Minimum Orders",
      description: "Minimum order values for free delivery to be confirmed. Small-order delivery options under consideration.",
      status: "pending",
    },
  ];

  const contactMethods = [
    { icon: <Phone className="h-5 w-5" aria-hidden="true" />, text: "+44 0000 000000", href: "tel:+440000000000", label: "Phone" },
    { icon: <Mail className="h-5 w-5" aria-hidden="true" />, text: "deliveries@amtrading.example.com", href: "mailto:deliveries@amtrading.example.com", label: "Email" },
  ];

  return (
    <div className="space-y-8">
      {/* Business Strategy: Shop Location + Delivery + Collection Fallback */}
      <section aria-labelledby="shop-location-heading" className="bg-surface-elevated rounded-2xl p-6 lg:p-8 border border-border-light">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8">
          <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary flex-shrink-0" aria-hidden="true">
              <Store className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-heading-2 font-semibold text-text-primary">Our Shop Location</h3>
              <p className="text-body text-text-secondary mt-1">
                Visit our warehouse & trade counter at <strong className="text-text-primary">[Business Address — Pending Confirmation]</strong>
              </p>
            </div>
          </div>
          <div className="flex-1 border-l lg:border-l-0 lg:border-t lg:mt-8 lg:pt-8">
            <p className="text-body-lg text-text-secondary">
              <strong className="text-text-primary">Trade customers welcome.</strong> Walk in during business hours, browse stock, and collect orders same-day.
            </p>
          </div>
          <div className="lg:w-48 flex-shrink-0">
            <Button variant="outline" size="lg" className="w-full" asChild>
              <Link href="/contact">Get Directions</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Delivery Information */}
      <section aria-labelledby="delivery-info-heading">
        <h2 id="delivery-info-heading" className="text-heading-2 font-semibold text-text-primary mb-6">
          Delivery Service
        </h2>
        <p className="text-body text-text-secondary mb-8">
          We are finalising our delivery service details. All information below is
          <strong className="text-text-primary">Pending Business Confirmation</strong>
          and will be updated once verified.
        </p>

        <div className="space-y-4">
          {deliveryInfo.map((item, index) => (
            <div
              key={index}
              className={`flex items-start gap-4 p-6 bg-surface rounded-xl border ${
                item.status === "confirmed"
                  ? "border-success/30"
                  : item.status === "pending"
                  ? "border-warning/30"
                  : "border-border-light"
              }`}
            >
              <div
                className={`flex-shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-full ${
                  item.status === "confirmed"
                    ? "bg-success/10 text-success"
                    : item.status === "pending"
                    ? "bg-warning/10 text-warning"
                    : "bg-surface-elevated text-text-muted"
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-heading-3 font-semibold text-text-primary">{item.title}</h3>
                  <span
                    className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${
                      item.status === "confirmed"
                        ? "bg-success/10 text-success"
                        : item.status === "pending"
                        ? "bg-warning/10 text-warning"
                        : "bg-surface-elevated text-text-muted"
                    }`}
                  >
                    {item.status === "confirmed" && "Confirmed"}
                    {item.status === "pending" && "Pending Confirmation"}
                    {item.status === "unavailable" && "Not Available"}
                  </span>
                </div>
                <p className="text-body text-text-secondary">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Business Strategy: Delivery + Collection Fallback */}
      <section aria-labelledby="fallback-heading" className="bg-accent/5 border border-accent/20 rounded-2xl p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8">
          <div className="flex items-start gap-4">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 text-accent flex-shrink-0" aria-hidden="true">
              <Shield className="h-7 w-7" />
            </div>
            <div>
              <h3 id="fallback-heading" className="text-heading-2 font-semibold text-text-primary mb-2">
                Not in a Delivery Area? Collect from Our Shop.
              </h3>
              <p className="text-body text-text-secondary">
                If we don&apos;t deliver to your postcode yet, you can still access our full range.
                Place your order online or by phone, then collect from our trade counter at your convenience.
                Same-day collection available for stocked items.
              </p>
            </div>
          </div>
          <div className="lg:w-56 flex-shrink-0">
            <Button variant="primary" size="lg" className="w-full" asChild>
              <Link href="/products/category/">
                <ArrowRight className="mr-2 h-5 w-5" aria-hidden="true" />
                Shop & Collect
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Delivery Enquiries */}
      <section aria-labelledby="delivery-enquiries-heading" className="bg-surface-elevated rounded-2xl p-6 lg:p-8 border border-border-light">
        <h2 id="delivery-enquiries-heading" className="text-heading-2 font-semibold text-text-primary mb-6">
          Discuss Your Delivery Needs
        </h2>
        <p className="text-body text-text-secondary mb-8">
          Not sure if we deliver to your area? Have specific delivery requirements?
          Contact our distribution team directly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.href}
              className="flex items-center gap-4 p-6 bg-surface rounded-xl border border-border-light hover:border-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary flex-shrink-0" aria-hidden="true">
                {method.icon}
              </div>
              <div>
                <p className="text-body-sm text-text-muted">{method.label}</p>
                <p className="text-body font-medium text-text-primary">{method.text}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="primary" size="lg" asChild>
            <Link href="/contact">Submit Delivery Enquiry</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="https://wa.me/440000000000?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20delivery%20to%20my%20area.">WhatsApp Enquiry</Link>
          </Button>
        </div>
      </section>

      {/* Important Notice */}
      <section aria-labelledby="notice-heading" className="bg-warning/5 border border-warning/20 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 id="notice-heading" className="text-heading-3 font-semibold text-warning mb-2">
              Important: No Invented Coverage
            </h3>
            <p className="text-body text-text-secondary">
              A.M. Trading does not publish fictional delivery zones or speculative coverage.
              The map and information above show only <strong>confirmed</strong> delivery areas.
              All other regions are marked as <strong>Pending Business Confirmation</strong>
              until officially verified by our logistics team.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}