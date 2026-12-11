# A.M. Trading — Project Vision

## Business Context

A.M. Trading is a family-owned food products wholesale and distribution business based in [location — **Pending Business Confirmation**].

**Customers:** Bakeries, cafes, restaurants, hotels, catering businesses, food retailers, and other commercial buyers.

**Product categories:**
- Syrups and crushes
- Cream
- Cheese
- Sauces
- Frozen food products
- Ghee and dairy products
- Fondant and bakery ingredients
- Other relevant food products (future)

**What the website is NOT:**
- A traditional online shopping website with checkout
- An ecommerce platform with public pricing
- A B2C retail store

**What the website IS:**
- A professional product showcase
- A trust-building brand presence
- A wholesale enquiry generator
- A distribution network display

---

## Vision Statement

Build a modern, premium, professional, responsive website that looks like it was designed by a professional design agency — not a template, not a grocery store, not a cheap ecommerce site.

The website should:
1. **Establish credibility and trust** immediately on arrival.
2. **Showcase the product portfolio beautifully** — high-quality imagery, clean layouts, thoughtful hierarchy.
3. **Make it easy for businesses to discover products** — search, filters, logical categorization.
4. **Help customers enquire about bulk orders** — WhatsApp, phone, email, form, bulk list.
5. **Make contacting us effortless** — multiple channels, clear CTAs.
6. **Showcase the business, services, and distribution network** — story, values, coverage.
7. **Work exceptionally well on desktop, tablets, and mobile** — mobile-first, but desktop is intentional, not a shrunken afterthought.
8. **Be fast, SEO-friendly, accessible, and secure** — Core Web Vitals, semantic HTML, CSP, rate limits.
9. **Be scalable** — add categories, brands, products, and distribution areas without code changes.
10. **Allow the business owner to manage products without editing code** — admin dashboard with image upload.

---

## Success Criteria (Launch)

- Homepage loads < 2.5s LCP on 4G.
- All pages score ≥ 90 on Lighthouse Performance, Accessibility, Best Practices, SEO.
- Zero critical security findings.
- Admin can add/edit/delete products and upload images.
- WhatsApp enquiries work from product cards and bulk list.
- Contact form submits with spam protection.
- Distribution map displays confirmed areas.
- Responsive breakpoints work: mobile (≤640px), tablet (641–1024px), desktop (>1024px).
- No hardcoded product data in frontend — all from D1.

---

## Anti-Goals (What We Explicitly Avoid)

| Anti-Goal | Why |
|-----------|-----|
| Generic template aesthetic | Undermines premium positioning |
| Excessive rounded cards everywhere | Visual monotony, cheap feel |
| Heavy gradients and glassmorphism | Distracts from product photography |
| Unnecessary animations | Performance cost, accessibility risk |
| Too many colours | Dilutes brand identity |
| Crowded layouts | Reduces trust, hurts readability |
| Overuse of shadows | Dated, template-like |
| Excessive glassmorphism | Performance, legibility issues |
| Artificially oversized text | Not a substitute for hierarchy |
| Mobile layout = shrunken desktop | Poor UX, touch targets, readability |
| Online payments/checkout in v1 | Out of scope, adds complexity, security surface |
| Public pricing | Wholesale is negotiated per customer |
| Customer accounts for public users | Friction, not needed for enquiry model |
| Paid third-party services unless justified | Keep recurring costs near zero |

---

## Design Philosophy

> "Premium, modern, minimal, elegant, professional, food-focused, trustworthy, clean, responsive."

Use colour intelligently — not everywhere. Let product photography breathe. White space is not empty space.

---

## Scalability Targets

| Dimension | Target |
|-----------|--------|
| Product count | 500+ without schema changes |
| Categories | 20+ |
| Brands | 50+ |
| Distribution areas | 100+ |
| Admin users | 5 (role-based) |
| Concurrent enquiries | 1000+/day |

---

## Maintenance Philosophy

- Documentation is the source of truth. Update it when architecture changes.
- No silent dependency additions. Every new package needs a reason documented in DECISIONS.md.
- Security patches applied within 72 hours of disclosure.
- Database backups daily. Point-in-time recovery tested quarterly.