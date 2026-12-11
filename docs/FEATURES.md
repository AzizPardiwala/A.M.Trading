# A.M. Trading — Features

## 1. Product Enquiry

**Purpose:** Allow customers to enquire about a product through WhatsApp.

**Implementation:**
- Each product card displays a WhatsApp button/link.
- Button opens WhatsApp with pre-filled message: "I'd like to enquire about [Product Name] - [Quantity if provided] - [Business Name] - [Location]".
- No form submission - direct WhatsApp integration.

**Requirements:**
- WhatsApp link must work on mobile (click-to-open).
- Desktop shows clickable link or "Contact via WhatsApp" text.
- Message template must be customizable by admin (included in admin dashboard).
- No tracking of WhatsApp opens - just the link.

## 2. Bulk Enquiry List

**Purpose:** Allow customers to select multiple products and prepare a consolidated enquiry.

**Implementation:**
- Product catalogue page includes checkbox beside each product.
- "Add to Bulk List" button or similar.
- Bulk list view shows selected products with quantity fields (optional).
- "Submit Bulk Enquiry" button → opens WhatsApp with pre-filled message containing:
  - Selected products
  - Quantity requested (if provided)
  - Customer/business name
  - Location
  - Contact details (name, phone, WhatsApp, email)
  - Additional message
- Option to submit via contact form instead of WhatsApp.

**Requirements:**
- Bulk list must be persistent (localStorage or similar) until submission.
- No pricing shown - pricing is negotiated per customer.
- No account creation required for bulk enquiry.
- Form must include spam protection (CAPTCHA or equivalent).
- Admin can configure WhatsApp message template in admin dashboard.

## 3. Contact Form

**Purpose:** Enable potential customers to contact the business via form.

**Fields:**
- Name
- Business name
- Phone number
- WhatsApp number (optional, different from phone)
- Email
- Product interests (multi-select dropdown)
- Delivery location
- Message (textarea)

**Requirements:**
- Spam protection: CAPTCHA or rate limiting.
- Validation: all required fields must be filled.
- Success message after submission.
- Admin receives form submission via email or dashboard.
- No customer accounts - form is anonymous.
- Email validation required for email field.
- WhatsApp number must be valid format if provided.
- Product interests must map to actual product categories.

## 4. Distribution Map (Phase 9 — Launch Critical)

**Purpose:** Show confirmed delivery areas with interactive map.

**Implementation:**
- Leaflet + OpenStreetMap integration.
- Confirmed delivery areas marked on map.
- Business contact info for delivery enquiries.
- Do not invent delivery locations - must be confirmed by business owner.

## 5. Admin Dashboard (Future Phase)

**Purpose:** Allow business owner to manage products without editing code.

**Features:**
- Product management (add, edit, delete)
- Image upload and management (R2 integration)
- Category and brand management
- Packaging/size management
- Featured product marking
- Visibility control (active/inactive)
- All data stored in D1 database - no hardcoded content.

---

## Notes

- No online payments or checkout in initial release.
- All enquiry mechanisms focus on generating wholesale leads.
- Product data must come from database, not hardcoded.
- WhatsApp integration must work without requiring user to be logged in.
- Bulk enquiry list should allow saving drafts.
- Contact form must have spam protection and validation.
- Distribution map must use Leaflet + OpenStreetMap as specified.