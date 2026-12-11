"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, Phone, Mail, MapPin, ArrowRight, CheckCircle, AlertCircle, Loader2, Shield } from "lucide-react";

// Extend Window interface for Turnstile
declare global {
  interface Window {
    turnstile: {
      render: (container: HTMLElement, options: {
        sitekey: string;
        theme?: string;
        callback: (token: string) => void;
        "expired-callback": () => void;
        "error-callback": () => void;
      }) => string;
      reset: (widgetId: string) => void;
    };
  }
}
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select, MultiSelect } from "@/components/ui/Select";

interface ContactFormData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  productInterests: string[];
  deliveryLocation: string;
  message: string;
}

interface FormErrors {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  whatsappNumber?: string;
  productInterests?: string;
  deliveryLocation?: string;
  message?: string;
  general?: string;
}

const PRODUCT_CATEGORIES = [
  { value: "syrups", label: "Syrups & Crushes" },
  { value: "cream", label: "Cream & Dairy" },
  { value: "cheese", label: "Cheese" },
  { value: "sauces", label: "Sauces" },
  { value: "frozen", label: "Frozen Foods" },
  { value: "ghee", label: "Ghee & Dairy Fats" },
  { value: "fondant", label: "Fondant & Bakery" },
];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[\d\s\+\-\(\)]{7,}$/;

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    whatsappNumber: "",
    productInterests: [],
    deliveryLocation: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState("");
  const [turnstileLoaded, setTurnstileLoaded] = useState(false);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetId = useRef<string | null>(null);
  const csrfTokenRef = useRef<string>("");

  // Load contact CSRF token (double-submit; token kept in memory only)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/contact/csrf-token", { credentials: "same-origin" });
        if (res.ok && !cancelled) {
          const data = await res.json();
          if (data.token) csrfTokenRef.current = data.token;
        }
      } catch {
        // Submit will surface a clear error if the token is missing.
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Load Turnstile script and check if enabled
  useEffect(() => {
    const checkTurnstile = async () => {
      try {
        const response = await fetch("/api/contact/turnstile-config");
        if (response.ok) {
          const data = await response.json();
          if (data.enabled && data.siteKey) {
            // Load Turnstile script
            if (!document.querySelector('script[src*="turnstile"]')) {
              const script = document.createElement("script");
              script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
              script.async = true;
              script.defer = true;
              document.head.appendChild(script);
            }
            setTurnstileLoaded(true);
          }
        }
      } catch (error) {
        console.warn("Turnstile config check failed:", error);
      }
    };
    checkTurnstile();
  }, []);

  // Render Turnstile widget when loaded
  useEffect(() => {
    if (!turnstileLoaded || !turnstileRef.current) return;

    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!siteKey || typeof window.turnstile === "undefined") return;

    // Clear existing widget
    turnstileRef.current.innerHTML = "";

    const widgetId = window.turnstile.render(turnstileRef.current, {
      sitekey: siteKey,
      theme: "light",
      // @ts-expect-error - action is a valid Turnstile option but not in TypeScript types
      action: "contact_form",
      callback: (token: string) => {
        setTurnstileToken(token);
        setTurnstileError("");
      },
      "expired-callback": () => {
        setTurnstileToken("");
        setTurnstileError("Security verification expired. Please try again.");
      },
      "error-callback": () => {
        setTurnstileToken("");
        setTurnstileError("Security verification failed. Please refresh and try again.");
      },
    });
    turnstileWidgetId.current = widgetId;
  }, [turnstileLoaded]);

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 2) return "Name must be at least 2 characters";
        break;
      case "businessName":
        if (!value.trim()) return "Business name is required";
        if (value.trim().length < 2) return "Business name must be at least 2 characters";
        break;
      case "email":
        if (!value.trim()) return "Email is required";
        if (!emailRegex.test(value)) return "Please enter a valid email address";
        break;
      case "phone":
        if (value.trim() && !phoneRegex.test(value)) return "Please enter a valid phone number";
        break;
      case "whatsappNumber":
        if (value.trim() && !phoneRegex.test(value)) return "Please enter a valid WhatsApp number";
        break;
      case "message":
        if (!value.trim()) return "Message is required";
        if (value.trim().length < 10) return "Message must be at least 10 characters";
        if (value.trim().length > 2000) return "Message must not exceed 2000 characters";
        break;
    }
    return undefined;
  };

  const handleChange = (name: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    const errorKey = name as keyof FormErrors;
    if (errors[errorKey]) {
      setErrors(prev => ({ ...prev, [errorKey]: undefined }));
    }
  };

  const handleSelectChange = (value: string[]) => {
    handleChange("productInterests", value);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    const requiredFields: (keyof ContactFormData)[] = ["name", "businessName", "email", "message"];

    for (const field of requiredFields) {
      const error = validateField(field, formData[field] as string);
      if (error) newErrors[field] = error;
    }

    if (formData.phone && !phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (formData.whatsappNumber && !phoneRegex.test(formData.whatsappNumber)) {
      newErrors.whatsappNumber = "Please enter a valid WhatsApp number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateWhatsAppUrl = (): string => {
    const baseNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+440000000000";

    // Detect placeholder numbers and disable WhatsApp
    const isPlaceholder = baseNumber.includes("0000000") || baseNumber === "+440000000000";

    if (isPlaceholder) {
      return "#"; // Disabled - placeholder number
    }

    const cleanNumber = baseNumber.replace(/[\s\-\(\)]/g, "");

    const messageParts = [
      `New wholesale enquiry from ${formData.name} (${formData.businessName})`,
      `Email: ${formData.email}`,
      formData.phone && `Phone: ${formData.phone}`,
      formData.whatsappNumber && `WhatsApp: ${formData.whatsappNumber}`,
      formData.deliveryLocation && `Delivery location: ${formData.deliveryLocation}`,
      formData.productInterests.length && `Product interests: ${formData.productInterests.map(p => PRODUCT_CATEGORIES.find(c => c.value === p)?.label || p).join(", ")}`,
      `Message: ${formData.message}`,
    ].filter(Boolean);

    const message = encodeURIComponent(messageParts.join("\n\n"));
    return `https://wa.me/${cleanNumber}?text=${message}`;
  };

  const isWhatsAppDisabled = (): boolean => {
    const baseNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+440000000000";
    return baseNumber.includes("0000000") || baseNumber === "+440000000000";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Check Turnstile if loaded and enabled
    if (turnstileLoaded && !turnstileToken) {
      setTurnstileError("Please complete the security verification.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setSubmitMessage("");

    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (csrfTokenRef.current) headers["x-contact-csrf-token"] = csrfTokenRef.current;
      const response = await fetch("/api/contact", {
        method: "POST",
        headers,
        credentials: "same-origin",
        body: JSON.stringify({
          ...formData,
          turnstileToken,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setSubmitMessage("Your enquiry has been submitted successfully. We'll get back to you within 1-2 business days.");
        setFormData({
          name: "",
          businessName: "",
          email: "",
          phone: "",
          whatsappNumber: "",
          productInterests: [],
          deliveryLocation: "",
          message: "",
        });
        setTurnstileToken("");
        if (turnstileWidgetId.current && typeof window.turnstile !== "undefined") {
          window.turnstile.reset(turnstileWidgetId.current);
        }
      } else {
        setSubmitStatus("error");
        setSubmitMessage(data.error || "Failed to submit enquiry. Please try again or contact us directly.");
        if (data.error?.includes("Security verification")) {
          setTurnstileError(data.error);
          setTurnstileToken("");
        }
      }
    } catch {
      setSubmitStatus("error");
      setSubmitMessage("Network error. Please try again or contact us directly via WhatsApp or phone.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const url = generateWhatsAppUrl();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {/* Honeypot field - hidden from users but visible to bots */}
      <input type="text" name="website" id="website" autoComplete="off" tabIndex={-1} style={{ display: "none" }} aria-hidden="true" />

      <fieldset className="space-y-5 rounded-xl border border-border-light bg-white p-6 shadow-[0_2px_12px_-6px_rgba(20,37,29,0.10)] sm:p-7">
        <legend className="px-2 text-sm font-semibold uppercase tracking-[0.14em] text-primary">Your details</legend>
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1.5">
          <span className="text-body-sm font-medium text-text-primary">Your Name <span className="text-error" aria-hidden="true">*</span></span>
          <Input
            type="text"
            value={formData.name}
            onChange={e => handleChange("name", e.target.value)}
            onBlur={e => { const err = validateField("name", e.target.value); setErrors(prev => ({ ...prev, name: err })); }}
            placeholder="John Smith"
            required
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            maxLength={100}
          />
          {errors.name && <p id="name-error" className="text-body-sm text-error" role="alert">{errors.name}</p>}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-body-sm font-medium text-text-primary">Business Name <span className="text-error" aria-hidden="true">*</span></span>
          <Input
            type="text"
            value={formData.businessName}
            onChange={e => handleChange("businessName", e.target.value)}
            onBlur={e => { const err = validateField("businessName", e.target.value); setErrors(prev => ({ ...prev, businessName: err })); }}
            placeholder="Smith's Bakery"
            required
            aria-required="true"
            aria-invalid={!!errors.businessName}
            aria-describedby={errors.businessName ? "businessName-error" : undefined}
            maxLength={100}
          />
          {errors.businessName && <p id="businessName-error" className="text-body-sm text-error" role="alert">{errors.businessName}</p>}
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-body-sm font-medium text-text-primary">Email <span className="text-error" aria-hidden="true">*</span></span>
        <Input
          type="email"
          value={formData.email}
          onChange={e => handleChange("email", e.target.value)}
          onBlur={e => { const err = validateField("email", e.target.value); setErrors(prev => ({ ...prev, email: err })); }}
          placeholder="john@smithsbakery.co.uk"
          required
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          maxLength={255}
        />
        {errors.email && <p id="email-error" className="text-body-sm text-error" role="alert">{errors.email}</p>}
      </label>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-body-sm font-medium text-text-primary">Phone</span>
          <Input
            type="tel"
            value={formData.phone}
            onChange={e => handleChange("phone", e.target.value)}
            onBlur={e => { const err = validateField("phone", e.target.value); setErrors(prev => ({ ...prev, phone: err })); }}
            placeholder="+44 7xxx xxxxxx"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            maxLength={30}
          />
          {errors.phone && <p id="phone-error" className="text-body-sm text-error" role="alert">{errors.phone}</p>}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-body-sm font-medium text-text-primary">WhatsApp Number (optional)</span>
          <Input
            type="tel"
            value={formData.whatsappNumber}
            onChange={e => handleChange("whatsappNumber", e.target.value)}
            onBlur={e => { const err = validateField("whatsappNumber", e.target.value); setErrors(prev => ({ ...prev, whatsappNumber: err })); }}
            placeholder="+44 7xxx xxxxxx"
            aria-invalid={!!errors.whatsappNumber}
            aria-describedby={errors.whatsappNumber ? "whatsapp-error" : undefined}
            maxLength={30}
          />
          {errors.whatsappNumber && <p id="whatsapp-error" className="text-body-sm text-error" role="alert">{errors.whatsappNumber}</p>}
        </label>
      </div>
      </fieldset>

      <fieldset className="space-y-5 rounded-xl border border-border-light bg-white p-6 shadow-[0_2px_12px_-6px_rgba(20,37,29,0.10)] sm:p-7">
        <legend className="px-2 text-sm font-semibold uppercase tracking-[0.14em] text-primary">Your enquiry</legend>
      <label className="flex flex-col gap-1.5">
        <span className="text-body-sm font-medium text-text-primary">Product Interests</span>
        <MultiSelect
          value={formData.productInterests}
          onValueChange={handleSelectChange}
          name="productInterests"
          placeholder="Select product categories..."
          options={PRODUCT_CATEGORIES}
          error={errors.productInterests}
          helperText="Hold Ctrl/Cmd to select multiple categories"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-body-sm font-medium text-text-primary">Delivery Location</span>
        <Input
          type="text"
          value={formData.deliveryLocation}
          onChange={e => handleChange("deliveryLocation", e.target.value)}
          placeholder="Postcode, city, or region"
          maxLength={200}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-body-sm font-medium text-text-primary">Message <span className="text-error" aria-hidden="true">*</span></span>
        <Textarea
          value={formData.message}
          onChange={e => handleChange("message", e.target.value)}
          onBlur={e => { const err = validateField("message", e.target.value); setErrors(prev => ({ ...prev, message: err })); }}
          placeholder="Tell us about your requirements, volumes, delivery location, and any specific questions..."
          rows={5}
          required
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : "message-help"}
          maxLength={2000}
        />
        {errors.message && <p id="message-error" className="text-body-sm text-error" role="alert">{errors.message}</p>}
        <p id="message-help" className="text-body-sm text-text-muted">Minimum 10 characters, maximum 2000</p>
      </label>

      {/* Submit Status */}
      {submitStatus === "success" && (
        <div className="flex items-center gap-3 p-4 bg-success/10 border border-success/30 rounded-xl" role="status">
          <CheckCircle className="h-5 w-5 text-success flex-shrink-0" aria-hidden="true" />
          <p className="text-body text-success">{submitMessage}</p>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="flex items-center gap-3 p-4 bg-error/10 border border-error/30 rounded-xl" role="alert">
          <AlertCircle className="h-5 w-5 text-error flex-shrink-0" aria-hidden="true" />
          <p className="text-body text-error">{submitMessage}</p>
        </div>
      )}

      {errors.general && submitStatus !== "success" && (
        <div className="flex items-center gap-3 p-4 bg-error/10 border border-error/30 rounded-xl" role="alert">
          <AlertCircle className="h-5 w-5 text-error flex-shrink-0" aria-hidden="true" />
          <p className="text-body text-error">{errors.general}</p>
        </div>
      )}

      {/* Turnstile CAPTCHA */}
      {turnstileLoaded && (
        <div className="flex items-center justify-center">
          <div ref={turnstileRef} className="w-full max-w-xs" />
          {turnstileError && (
            <div className="flex items-center gap-3 p-4 bg-error/10 border border-error/30 rounded-xl" role="alert">
              <AlertCircle className="h-5 w-5 text-error flex-shrink-0" aria-hidden="true" />
              <p className="text-body text-error">{turnstileError}</p>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto flex-1"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </>
          )}
        </Button>

        {isWhatsAppDisabled() ? (
          <button
            type="button"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-border-light text-text-muted font-medium rounded-lg cursor-not-allowed"
            disabled
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>WhatsApp — Pending Configuration</span>
          </button>
        ) : (
          <a
            href={generateWhatsAppUrl()}
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-accent text-accent font-medium rounded-lg transition-colors hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>
        )}
      </div>

      </fieldset>

      <p className="text-center text-sm leading-relaxed text-text-muted">
        By submitting this form, you agree to us processing your data to respond to your enquiry. See our{" "}
        <a href="/privacy" className="font-medium text-primary underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}