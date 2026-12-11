import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";
import { verifyTurnstileToken, isTurnstileEnabled } from "@/lib/turnstile";
import { verifyContactCsrf } from "@/lib/contact-csrf";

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

interface ValidationError {
  field: string;
  message: string;
}

function validateContactForm(data: ContactFormData): ValidationError[] {
  const errors: ValidationError[] = [];
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[\d\s\+\-\(\)]{7,}$/;

  if (!data.name || data.name.trim().length < 2) {
    errors.push({ field: "name", message: "Name must be at least 2 characters" });
  }
  if (!data.businessName || data.businessName.trim().length < 2) {
    errors.push({ field: "businessName", message: "Business name must be at least 2 characters" });
  }
  if (!data.email || !emailRegex.test(data.email)) {
    errors.push({ field: "email", message: "Invalid email address" });
  }
  if (!data.message || data.message.trim().length < 10) {
    errors.push({ field: "message", message: "Message must be at least 10 characters" });
  }
  if (data.phone && !phoneRegex.test(data.phone)) {
    errors.push({ field: "phone", message: "Invalid phone number format" });
  }
  if (data.whatsappNumber && !phoneRegex.test(data.whatsappNumber)) {
    errors.push({ field: "whatsappNumber", message: "Invalid WhatsApp number format" });
  }
  if (data.message && data.message.length > 2000) {
    errors.push({ field: "message", message: "Message must not exceed 2000 characters" });
  }

  return errors;
}

function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+=/gi, "");
}

function generateEnquiryEmail(data: ContactFormData): { subject: string; text: string; html: string } {
  const productLabels = [
    { value: "syrups", label: "Syrups & Crushes" },
    { value: "cream", label: "Cream & Dairy" },
    { value: "cheese", label: "Cheese" },
    { value: "sauces", label: "Sauces" },
    { value: "frozen", label: "Frozen Foods" },
    { value: "ghee", label: "Ghee & Dairy Fats" },
    { value: "fondant", label: "Fondant & Bakery" },
  ];

  const products = data.productInterests.map(p =>
    productLabels.find(c => c.value === p)?.label || p
  ).join(", ") || "Not specified";

  const subject = `New Wholesale Enquiry: ${data.name} - ${data.businessName}`;

  const text = `
New Wholesale Enquiry Received

Contact Details:
- Name: ${data.name}
- Business: ${data.businessName}
- Email: ${data.email}
- Phone: ${data.phone || "Not provided"}
- WhatsApp: ${data.whatsappNumber || "Not provided"}
- Delivery Location: ${data.deliveryLocation || "Not specified"}
- Product Interests: ${products}

Message:
${data.message}

---
Submitted via A.M. Trading contact form
  `.trim();

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #14251D; color: #F4F0E6; padding: 20px; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
    .field { margin-bottom: 16px; }
    .label { font-weight: 600; color: #14251D; }
    .value { margin-top: 4px; }
    .message-box { background: white; padding: 16px; border-radius: 6px; border: 1px solid #e0e0e0; white-space: pre-wrap; }
    .footer { margin-top: 20px; padding-top: 16px; border-top: 1px solid #e0e0e0; font-size: 12px; color: #666; }
  </style>
</head>
<body>
  <div class="header">
    <h2 style="margin: 0;">New Wholesale Enquiry</h2>
  </div>
  <div class="content">
    <div class="field">
      <div class="label">Name</div>
      <div class="value">${sanitizeInput(data.name)}</div>
    </div>
    <div class="field">
      <div class="label">Business Name</div>
      <div class="value">${sanitizeInput(data.businessName)}</div>
    </div>
    <div class="field">
      <div class="label">Email</div>
      <div class="value"><a href="mailto:${sanitizeInput(data.email)}">${sanitizeInput(data.email)}</a></div>
    </div>
    <div class="field">
      <div class="label">Phone</div>
      <div class="value">${sanitizeInput(data.phone) || "Not provided"}</div>
    </div>
    <div class="field">
      <div class="label">WhatsApp</div>
      <div class="value">${sanitizeInput(data.whatsappNumber) || "Not provided"}</div>
    </div>
    <div class="field">
      <div class="label">Delivery Location</div>
      <div class="value">${sanitizeInput(data.deliveryLocation) || "Not specified"}</div>
    </div>
    <div class="field">
      <div class="label">Product Interests</div>
      <div class="value">${sanitizeInput(products)}</div>
    </div>
    <div class="field">
      <div class="label">Message</div>
      <div class="message-box">${sanitizeInput(data.message)}</div>
    </div>
    <div class="footer">
      Submitted via A.M. Trading contact form on ${new Date().toISOString()}
    </div>
  </div>
</body>
</html>
  `.trim();

  return { subject, text, html };
}

async function sendEmailViaWebhook(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  const webhookSecret = process.env.CONTACT_WEBHOOK_SECRET;

  if (!webhookUrl) {
    return { success: false, error: "Webhook URL not configured" };
  }

  const { subject, text, html } = generateEnquiryEmail(data);

  const payload = {
    subject,
    text,
    html,
    metadata: {
      source: "am-trading-contact-form",
      timestamp: new Date().toISOString(),
      name: data.name,
      businessName: data.businessName,
      email: data.email,
      // Admin notification flag
      notifyAdmin: true,
    },
  };

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (webhookSecret) {
    headers["Authorization"] = `Bearer ${webhookSecret}`;
  }

  // Retry logic with exponential backoff
  const maxRetries = 3;
  const baseDelay = 1000; // 1 second

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.CONTACT_WEBHOOK_SECRET && { "Authorization": `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}` }),
        },
        body: JSON.stringify({
          subject: `New Wholesale Enquiry: ${sanitizeInput(data.name)} - ${sanitizeInput(data.businessName)}`,
          text: generateEnquiryEmail(data).text,
          html: generateEnquiryEmail(data).html,
          metadata: {
            source: "am-trading-contact-form",
            timestamp: new Date().toISOString(),
            name: data.name,
            businessName: data.businessName,
            email: data.email,
            notifyAdmin: true,
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        if (attempt < 2) {
          // Wait before retry with exponential backoff
          await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
          continue;
        }
        return { success: false, error: `Webhook failed after ${maxRetries + 1} attempts: ${response.status} ${errorText}` };
      }

      return { success: true };
    } catch (error) {
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
        continue;
      }
      if (error instanceof Error && error.name === "AbortError") {
        return { success: false, error: "Webhook request timeout" };
      }
      return { success: false, error: `Webhook request failed: ${error instanceof Error ? error.message : "Unknown error"}` };
    }
  }

  return { success: false, error: "Webhook delivery failed after all retries" };
}

async function storeEnquiryInD1(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
  try {
    const context = await getCloudflareContext({ async: true });
    const DB = context?.env?.DB;

    if (!DB) {
      return { success: false, error: "D1 database binding not available" };
    }

    const sanitizedData = {
      name: sanitizeInput(data.name),
      businessName: sanitizeInput(data.businessName),
      email: sanitizeInput(data.email),
      phone: sanitizeInput(data.phone),
      whatsappNumber: sanitizeInput(data.whatsappNumber),
      productInterests: JSON.stringify(data.productInterests),
      deliveryLocation: sanitizeInput(data.deliveryLocation),
      message: sanitizeInput(data.message),
      status: "new",
      createdAt: new Date().toISOString(),
    };

    await DB.prepare(
      `INSERT INTO contact_enquiries (name, business_name, email, phone, whatsapp_number, product_interests, delivery_location, message, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      sanitizedData.name,
      sanitizedData.businessName,
      sanitizedData.email,
      sanitizedData.phone,
      sanitizedData.whatsappNumber,
      sanitizedData.productInterests,
      sanitizedData.deliveryLocation,
      sanitizedData.message,
      sanitizedData.status,
      sanitizedData.createdAt
    ).run();

    return { success: true };
  } catch (error) {
    return { success: false, error: `D1 insert failed: ${error instanceof Error ? error.message : "Unknown error"}` };
  }
}

// Generate idempotency key to prevent duplicate submissions
function generateIdempotencyKey(data: ContactFormData): string {
  const content = `${data.email}|${data.name}|${data.businessName}|${data.message}`.slice(0, 200);
  return Buffer.from(content).toString("base64").slice(0, 64);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    // CSRF check (double-submit, Phase 15) — before rate limit so forged
    // cross-origin spam cannot burn the victim's rate-limit budget.
    const csrfValid = await verifyContactCsrf(request);
    if (!csrfValid) {
      return NextResponse.json(
        { success: false, error: "CSRF validation failed. Please refresh the page and try again." },
        { status: 403 }
      );
    }

    // Rate limiting check
    const identifier = getClientIdentifier(request);
    const rateLimitResult = await checkRateLimit(identifier, {
      maxRequests: 5,
      windowMs: 15 * 60 * 1000,
      keyPrefix: "ratelimit:contact",
    });

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please wait before submitting another enquiry.",
          retryAfter: rateLimitResult.retryAfter,
        },
        { status: 429, headers: { "Retry-After": String(rateLimitResult.retryAfter || 900) } }
      );
    }

    const body = await request.json() as ContactFormData & { turnstileToken?: string; website?: string };

    // Honeypot check (website field is added by client form but not in ContactFormData type)
    if (typeof body.website === "string" && body.website.length > 0) {
      return NextResponse.json({ success: false, error: "Spam detected" }, { status: 400 });
    }

    // Turnstile verification
    if (isTurnstileEnabled()) {
      const turnstileResult = await verifyTurnstileToken(body.turnstileToken || "", "contact_form");
      if (!turnstileResult.success) {
        return NextResponse.json(
          { success: false, error: "Security verification failed. Please try again." },
          { status: 400 }
        );
      }
    }

    // Validate
    const validationErrors = validateContactForm(body);
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { success: false, error: "Validation failed", details: validationErrors },
        { status: 400 }
      );
    }

    // Sanitize all inputs
    const sanitizedData: ContactFormData = {
      name: sanitizeInput(body.name),
      businessName: sanitizeInput(body.businessName),
      email: sanitizeInput(body.email),
      phone: sanitizeInput(body.phone),
      whatsappNumber: sanitizeInput(body.whatsappNumber),
      productInterests: body.productInterests.map(sanitizeInput),
      deliveryLocation: sanitizeInput(body.deliveryLocation),
      message: sanitizeInput(body.message),
    };

    // Generate idempotency key to prevent duplicate submissions
    const idempotencyKey = generateIdempotencyKey(sanitizedData);

    // Store in D1 first (primary record) - check for duplicates
    try {
      const context = await getCloudflareContext({ async: true });
      const DB = context?.env?.DB;

      if (DB) {
        // Check if this exact enquiry was already submitted
        // Use strftime to compare UTC timestamps correctly
        const existing = await DB.prepare(
          `SELECT id FROM contact_enquiries WHERE email = ? AND name = ? AND business_name = ? AND message = ? AND created_at > datetime('now', '-1 hour', 'utc')`
        ).bind(
          sanitizedData.email,
          sanitizedData.name,
          sanitizedData.businessName,
          sanitizedData.message
        ).first<{ id: string }>();

        if (existing) {
          return NextResponse.json(
            { success: false, error: "This enquiry appears to have been submitted recently. Please wait before resubmitting." },
            { status: 409 }
          );
        }
      }
    } catch (error) {
      console.warn("Duplicate check failed:", error);
      // Continue even if duplicate check fails
    }

    // Store in D1 first (primary record)
    const d1Result = await storeEnquiryInD1(sanitizedData);
    if (!d1Result.success) {
      console.error("D1 storage failed:", d1Result.error);
      // If D1 fails, we cannot reliably prevent duplicates or track the enquiry
      return NextResponse.json(
        { success: false, error: "Unable to store enquiry. Please try again or contact us directly." },
        { status: 500 }
      );
    }

    // Send via webhook/email provider
    const webhookResult = await sendEmailViaWebhook(sanitizedData);
    if (!webhookResult.success) {
      console.error("Webhook delivery failed:", webhookResult.error);
      // Enquiry is stored in D1 - return success with warning about delivery
      return NextResponse.json(
        {
          success: true,
          warning: "Enquiry stored successfully, but email delivery failed. We'll retry automatically. You can also contact us directly.",
          deliveryFailed: true
        },
        { status: 200 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    { success: false, error: "Method not allowed" },
    { status: 405 }
  );
}