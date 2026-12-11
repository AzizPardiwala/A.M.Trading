"use client";

import { useState } from "react";
import { X, Trash2, Plus, Minus, MessageCircle, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import { useBulkEnquiry } from "@/lib/bulk-enquiry";
import type { BulkEnquiryItem } from "@/lib/bulk-enquiry";

export function BulkEnquiryPanel() {
  const {
    items,
    isOpen,
    closePanel,
    removeItem,
    updateQuantity,
    clearAll,
    totalItems,
    totalQuantity,
  } = useBulkEnquiry();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (items.length === 0) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setSubmitMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Bulk Enquiry",
          businessName: "Customer",
          email: "customer@example.com",
          message: buildBulkMessage(),
          productInterests: items.map((i) => i.id),
          bulkEnquiry: true,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setSubmitMessage("Your bulk enquiry has been submitted successfully. We'll get back to you within 1-2 business days.");
        clearAll();
      } else {
        setSubmitStatus("error");
        setSubmitMessage(data.error || "Failed to submit enquiry. Please try again or contact us directly.");
      }
    } catch {
      setSubmitStatus("error");
      setSubmitMessage("Network error. Please try again or contact us directly via WhatsApp or phone.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildBulkMessage = () => {
    const lines = [
      "Bulk Wholesale Enquiry",
      "======================",
      "",
      "Selected Products:",
      ...items.map((item, i) => `${i + 1}. ${item.name}${item.brand ? ` (${item.brand})` : ""} - Qty: ${item.quantity}${item.packagingInfo ? ` (${item.packagingInfo})` : ""}`),
      "",
      "Total items: " + items.length,
      "Total quantity: " + items.reduce((sum, item) => sum + item.quantity, 0),
      "",
      "Please provide wholesale pricing and availability for the above products.",
      "Contact me to discuss delivery and minimum order quantities.",
    ];
    return lines.join("\n");
  };

  const formatQuantity = (item: BulkEnquiryItem) => {
    if (item.quantity > 1) return `${item.quantity} x ${item.packagingInfo || "unit"}`;
    return item.packagingInfo || "1 unit";
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bulk-enquiry-heading"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40"
          onClick={closePanel}
          aria-hidden="true"
        />

        {/* Panel */}
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 300 }}
          className="fixed inset-y-0 right-0 z-50 w-full max-w-md lg:max-w-lg bg-surface-elevated border-l border-border-light flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bulk-enquiry-heading"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border-light sticky top-0 bg-surface-elevated z-10">
            <div>
              <h3 id="bulk-enquiry-heading" className="text-heading-3 font-semibold text-text-primary">Bulk Enquiry</h3>
              <p className="text-body-sm text-text-muted">{totalItems} product{totalItems !== 1 ? "s" : ""} • {totalQuantity} units</p>
            </div>
            <button
              onClick={closePanel}
              className="p-2 text-text-muted hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              aria-label="Close bulk enquiry"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" role="list" aria-label="Selected products">
            {items.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-body text-text-secondary">No products in bulk list.</p>
                <p className="text-body-sm text-text-muted mt-2">Add products from the catalogue to start a bulk enquiry.</p>
              </div>
            ) : (
              <AnimatePresence>
                {items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    className="bg-surface rounded-xl p-4 border border-border-light flex flex-col sm:flex-row sm:items-center gap-4"
                    role="listitem"
                  >
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className="relative w-16 h-16 bg-surface rounded-xl overflow-hidden flex-shrink-0" aria-hidden="true">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.imageAlt || item.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-surface flex items-center justify-center">
                            <span className="text-2xl">📦</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-body font-semibold text-text-primary truncate">{item.name}</h4>
                        {item.brand && <p className="text-body-sm text-text-secondary">{item.brand}</p>}
                        {item.category && <p className="text-body-sm text-text-muted">{item.category}</p>}
                        <p className="text-body-sm text-text-muted mt-1">{formatQuantity(item)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:w-48">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="p-2 rounded-lg bg-surface border border-border-light text-text-secondary hover:text-primary hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          aria-label={`Decrease quantity for ${item.name}`}
                        >
                          <Minus className="h-5 w-5" />
                        </button>
                        <span className="w-8 text-center text-body font-medium text-text-primary">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 rounded-lg bg-surface border border-border-light text-text-secondary hover:text-primary hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          aria-label={`Increase quantity for ${item.name}`}
                        >
                          <Plus className="h-5 w-5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 rounded-lg bg-error/10 border border-error/20 text-error hover:bg-error/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                        aria-label={`Remove ${item.name} from bulk list`}
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-border-light space-y-3">
            {items.length > 0 && (
              <div className="flex items-center justify-between py-2 border-t border-border-light">
                <span className="text-body font-medium text-text-primary">Total: {totalItems} items, {totalQuantity} units</span>
                <Button
                  variant="outline"
                  size="md"
                  onClick={clearAll}
                  disabled={isSubmitting}
                  aria-label="Clear all selected products"
                >
                  <Trash2 className="h-4 w-4 mr-1.5" aria-hidden="true" />
                  Clear All
                </Button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={handleSubmit}
                disabled={isSubmitting || items.length === 0}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" aria-hidden="true" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <MessageCircle className="h-5 w-5 mr-2" aria-hidden="true" />
                    Submit Bulk Enquiry
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="flex-1"
                onClick={() => {
                  const msg = encodeURIComponent(buildBulkMessage());
                  const baseNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+440000000000";
                  const cleanNumber = baseNumber.replace(/[\s\-\(\)]/g, "");
                  const isPlaceholder = baseNumber.includes("0000000") || baseNumber === "+440000000000";
                  if (isPlaceholder) return;
                  window.open(`https://wa.me/${cleanNumber}?text=${encodeURIComponent(buildBulkMessage())}`, "_blank", "noopener,noreferrer");
                }}
                disabled={items.length === 0}
              >
                <MessageCircle className="h-5 w-5 mr-2" aria-hidden="true" />
                <span>Via WhatsApp</span>
              </Button>
            </div>

            {/* Status Messages */}
            <AnimatePresence>
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-3 p-4 bg-success/10 border border-success/30 rounded-xl"
                  role="status"
                >
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0" aria-hidden="true" />
                  <p className="text-body text-success">{submitMessage}</p>
                </motion.div>
              )}
              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-3 p-4 bg-error/10 border border-error/30 rounded-xl"
                  role="alert"
                >
                  <X className="h-5 w-5 text-error flex-shrink-0" aria-hidden="true" />
                  <p className="text-body text-error">{submitMessage}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
      </AnimatePresence>
    );
}
const formatQuantity = (item: BulkEnquiryItem) => {
  if (item.quantity > 1) return `${item.quantity} x ${item.packagingInfo || "unit"}`;
  return item.packagingInfo || "1 unit";
}

