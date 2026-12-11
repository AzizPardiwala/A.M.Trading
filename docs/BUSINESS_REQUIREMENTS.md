# A.M. Trading — Business Requirements

## 1. Core Business Model

- **Wholesale distribution** of food products to commercial customers.
- **No direct-to-consumer ecommerce** — no checkout, no public pricing, no individual accounts.
- **Primary goal:** Generate wholesale enquiries (bulk orders) via website.

## 2. Product Management

- **Product categories:** Syrups and crushes, Cream, Cheese, Sauces, Frozen food products, Ghee and dairy products, Fondant and bakery ingredients, Other (future).
- **Product attributes:**
  - Name
  - Brand
  - Description
  - Images (multiple)
  - Category
  - Packaging/size information (when applicable)
  - Additional specifications (when available)
- **Product status:** Active / Inactive (hidden from public view)
- **Featured products:** Marked by admin — appear prominently in carousel and homepage.

## 3. Enquiry and Lead Generation

- **Product Enquiry:** WhatsApp link from product card (single product).
- **Bulk Enquiry List:**
  - Select multiple products.
  - Quantity requested (optional).
  - Customer/business name.
  - Location.
  - Contact details (name, phone, WhatsApp, email).
  - Additional message.
  - Submit via WhatsApp or contact form.
- **Contact Form:**
  - Name
  - Business name
  - Phone number
  - WhatsApp number (optional, different)
  - Email
  - Product interests (multi-select)
  - Delivery location
  - Message
- **Spam protection:** CAPTCHA or equivalent, rate limiting, input validation.
- **No customer accounts** for public users.

## 4. Distribution and Delivery

- **Distribution coverage:** [location — **Pending Business Confirmation**].
- **Confirmed delivery areas:** [not to be invented — **Pending Business Confirmation**].
- **Interactive map:** Leaflet + OpenStreetMap integration.
- **Delivery contact:** [phone/email — **Pending Business Confirmation**].

## 5. Admin Dashboard (Future Phase)

- **Product management:**
  - Add products
  - Edit products
  - Delete products
  - Upload product images
  - Change descriptions
  - Manage categories
  - Manage brands
  - Manage packaging sizes
  - Mark as featured
  - Control visibility (active/inactive)
- **Data source:** All product data from D1 database — no hardcoded content.
- **Authentication:** Server-side only, least privilege.
- **No public access** to admin functionality.

## 6. Technology Constraints

- **Initial infrastructure:** Free-tier Cloudflare Workers, D1, R2, Leaflet.
- **No paid third-party services** unless justified in DECISIONS.md.
- **Domain registration** is the primary initial expense.
- **No online payments** in initial release.

## 7. Non-Functional Requirements

- **Performance:** Lighthouse Performance ≥ 90, LCP < 2.5s on 4G.
- **Accessibility:** WCAG 2.1 AA compliance.
- **SEO:** Semantic HTML, meta tags, sitemap, robots.txt, structured data.
- **Security:** OWASP Top 10 mitigated, HTTPS everywhere, CSP, rate limiting.
- **Responsive:** Mobile-first, tablet, desktop breakpoints.
- **Scalable database:** Support 500+ products, 20+ categories, 50+ brands.

---

**All business information must be verified by the business owner.** Mark unconfirmed details as **Pending Business Confirmation**.