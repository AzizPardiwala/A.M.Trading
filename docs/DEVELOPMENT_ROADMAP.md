# A.M. Trading — Development Roadmap

## Phase Overview

Phases 1–9 are **launch-critical**. Phases 10–20 are progressive enhancements / future work.

---

## Phase 1: Project Foundation and Setup

**Objectives:**
- Initialise Next.js project (App Router), TypeScript, Tailwind, ESLint.
- Configure Cloudflare Workers via OpenNext.
- Set up GitHub repo, branching strategy, CI/CD skeleton.
- Set up environment, secrets, D1 + R2 bindings.
- Set up AGENTS.md, docs, task tracker.

**Tasks:**
- [ ] Scaffold Next.js project
- [ ] Install/integrate Tailwind CSS
- [ ] Configure TypeScript
- [ ] Configure ESLint + Prettier
- [ ] Set up Cloudflare Workers + D1 + R2 via OpenNext
- [ ] Create GitHub repo + workflows
- [ ] Set up local dev (wrangler, .env.example)

**Dependencies:** None (foundation).

**Expected outcome:** Working local dev environment, CI skeleton.

**Testing requirements:** Local dev runs on `wrangler dev`; CI lint/typecheck passes.

**Completion criteria:** Developer can run `dev`, run lint/typecheck, deploy preview works.

---

## Phase 2: Design System and Reusable Components

**Objectives:**
- Define design tokens (colours, typography, spacing) from DESIGN_SYSTEM.md.
- Build reusable components: Button, Card, SectionHeading, Container, etc.
- Set up Framer Motion with reduced-motion support.

**Tasks:**
- [ ] Set up Tailwind config with brand tokens (forest green, ivory, gold, white).
- [ ] Set up font loading (next/font).
- [ ] Create Container, Section, Button, Heading components.
- [ ] Create ProductCard component.
- [ ] Create CTAButton component.
- [ ] Create Navbar + Footer components.
- [ ] Framer Motion setup with reduced-motion.

**Dependencies:** Phase 1.

**Expected outcome:** Design system primitives in place; no pages yet.

**Testing requirements:** Storybook-less: component self-check via dev server.

**Completion criteria:** Can render components with design tokens.

---

## Phase 3: Header, Navigation, Footer and Responsive Layouts

**Objectives:**
- Build responsive header (nav, mobile menu), footer.
- Global layout (HTML structure, metadata).

**Tasks:**
- [ ] Header with logo, nav links, mobile menu.
- [ ] Footer with contact info (placeholders), links, categories.
- [ ] Global layout metadata.
- [ ] Responsive container behavior.

**Dependencies:** Phase 2.

**Expected outcome:** Base layout complete.

**Testing requirements:** Mobile + desktop nav.

**Completion criteria:** Navigation works across breakpoints.

---

## Phase 4: Homepage

**Objectives:**
- Hero section with headline, subheadline, CTA, hero image.
- Main CTA.
- Product category showcase.
- Signature carousel (semicircular desktop; adaptive mobile).
- Featured products.
- Who We Serve section.
- About intro.
- Distribution section.
- Contact CTA.
- Footer.

**Tasks:**
- [ ] Hero section (image, headline, subheadline, CTA).
- [ ] Category showcase section.
- [ ] Signature carousel: semicircular desktop layout, mobile adaptive layout, swipe/arrows/category nav.
- [ ] Featured products (from DB / seed).
- [ ] Who We Serve section.
- [ ] About intro.
- [ ] Distribution teaser.
- [ ] Contact CTA.
- [ ] Footer integration.

**Dependencies:** Phase 3.

**Expected outcome:** Homepage fully composed with signature carousel.

**Testing requirements:** Mobile + desktop; accessibility; performance; reduced motion.

**Completion criteria:** Homepage complete and responsive; carousel functional.

---

## Phase 5: Product Categories and Category Pages

**Objectives:**
- Implement category pages/sections.
- Reusable category filtering components.

**Tasks:**
- [ ] Category page layouts.
- [ ] Category filtering integration (reusable components).
- [ ] Category navigation UI.
- [ ] Carousel must not be only browse method — grid coming in Phase 6.

**Dependencies:** Phase 4.

**Expected outcome:** Category pages and filtering components ready for catalogue.

**Testing requirements:** Category navigation; filter interactions; responsive.

**Completion criteria:** Category pages functional; filtering components reusable.

---

## Phase 6: Product Catalogue, Search and Filtering

**Objectives:**
- Full product catalogue.
- Search (name, description, brand, category).
- Category + brand filters.
- Product cards.
- Bulk enquiry list.
- No public pricing.

**Tasks:**
- [ ] Product listing page with data from D1.
- [ ] Search implementation.
- [ ] Category/brand filters.
- [ ] Product cards (image, name, brand, short desc, WhatsApp CTA).
- [ ] Bulk enquiry selection list.
- [ ] WhatsApp deep links.

**Dependencies:** Phase 5.

**Expected outcome:** Complete catalogue usable.

**Testing requirements:** Search/filter accuracy; bulk list state.

**Completion criteria:** Catalogue complete.

---

## Phase 7: Product Details Pages

**Objectives:**
- `/products/[slug]` detail page.
- Full description, images, packaging info, specs, related products, enquiry, WhatsApp, add to bulk list.

**Tasks:**
- [ ] Product detail page from D1.
- [ ] Multiple images with primary/first.
- [ ] Packaging info display.
- [ ] Specifications display.
- [ ] Related products.
- [ ] WhatsApp enquiry button.
- [ ] Add to bulk list.

**Dependencies:** Phase 6.

**Expected outcome:** Product detail page complete.

**Testing requirements:** Related products, image handling.

**Completion criteria:** Product detail functional.

---

## Phase 8: About Us and Who We Serve

**Objectives:**
- About page with business story, values, approach, quality, reliability.
- Who We Serve section/page.

**Tasks:**
- [ ] About page content from owner (no invented facts).
- [ ] Who We Serve page/section.

**Dependencies:** Phase 3 (layout/footer).

**Expected outcome:** Content pages complete.

**Testing requirements:** Content accuracy (no invented facts).

**Completion criteria:** Content-driven pages.

---

## Phase 9: Distribution Map and Delivery Information

**Objectives:**
- Distribution page with Leaflet map.
- Confirmed delivery areas.
- Business contact for delivery enquiries.

**Tasks:**
- [ ] Leaflet integration.
- [ ] OSM tiles.
- [ ] Distribution area markers from D1.
- [ ] Business contact.

**Dependencies:** Phase 3.

**Expected outcome:** Map page complete.

**Testing requirements:** Map renders; no invented locations.

**Completion criteria:** Distribution page live.

---

## Phase 10: Contact Page, Enquiry Form and WhatsApp

**Objectives:**
- Contact page.
- Contact form (spam-protected).
- WhatsApp options throughout.

**Tasks:**
- [ ] Contact page with phone, WhatsApp, email, address, map, hours.
- [ ] Contact form (fields, validation, spam protection, success message).
- [ ] Email/webhook delivery of submissions.
- [ ] Admin notification of enquiries.

**Dependencies:** Phase 8.

**Expected outcome:** Enquiry channels complete.

**Testing requirements:** Spam rejection, validation, success.

**Completion criteria:** Contact + form working.

---

## Phase 11: Bulk Enquiry Functionality

**Objectives:**
- Bulk enquiry list with multiple product selection, quantities, submit via WhatsApp or form.

**Tasks:**
- [ ] Bulk list UI (selection, quantities).
- [ ] Submission via WhatsApp (pre-filled message).
- [ ] Submission via contact form.
- [ ] Admin aggregation view (future).

**Dependencies:** Phase 6, Phase 10.

**Expected outcome:** Bulk enquiry flow complete.

**Testing requirements:** Multi-product list works; submission correct.

**Completion criteria:** Bulk enquiry functional.

---

## Phase 12: Database and Backend Architecture

**Objectives:**
- Finalise D1 schema (see DATABASE_SCHEMA.md).
- Migrations.
- API routes/server actions for product reads.

**Tasks:**
- [ ] Apply initial migration.
- [ ] Seed categories/brands (admin-managed).
- [ ] Product read endpoints.
- [ ] Auth session handling.

**Dependencies:** Phase 1.

**Expected outcome:** Database layer complete.

**Testing requirements:** CRUD via admin.

**Completion criteria:** DB wired.

---

## Phase 13: Admin Dashboard and Product Management

**Objectives:**
- Full admin dashboard.

**Tasks:**
- [ ] Admin login page + auth.
- [ ] Product list + CRUD UI.
- [ ] Category + brand management.
- [ ] Featured management.
- [ ] Visibility control.

**Dependencies:** Phase 12.

**Expected outcome:** Admin functional.

**Testing requirements:** Auth, CRUD, permissions.

**Completion criteria:** Admin operational.

---

## Phase 14: Image Upload and R2 Integration

**Objectives:**
- R2 upload, validation, processing, variant generation.

**Tasks:**
- [ ] R2 bucket setup.
- [ ] Upload endpoint + validation (JPEG/PNG/WebP, 5MB, magic bytes).
- [ ] SVG rejection.
- [ ] Variant generation.
- [ ] Image display in frontend.

**Dependencies:** Phase 12, Phase 13.

**Expected outcome:** Admin can upload images; products show them.

**Testing requirements:** Valid/invalid uploads, size limits.

**Completion criteria:** Image pipeline complete.

---

## Phase 15: Cybersecurity Hardening

**Objectives:**
- Implement all security requirements (SECURITY.md).

**Tasks:**
- [ ] CSP, security headers.
- [ ] Rate limiting.
- [ ] Spam protection (Turnstile).
- [ ] Session management hardening.
- [ ] Secrets management.
- [ ] D1 query parameterization.
- [ ] Admin auth tests.

**Dependencies:** Phase 12.

**Expected outcome:** Security baseline in place.

**Testing requirements:** Security test suite (TESTING.md).

**Completion criteria:** Hardening verified.

---

## Phase 16: SEO and Performance Optimisation

**Objectives:**
- Implement SEO + performance requirements (SEO_AND_PERFORMANCE.md).

**Tasks:**
- [ ] Metadata per page.
- [ ] Sitemap, robots.txt.
- [ ] Structured data.
- [ ] OG tags.
- [ ] Image optimization.
- [ ] Lighthouse audit fixes.

**Dependencies:** Phase 4 (pages exist).

**Expected outcome:** SEO baseline in place.

**Testing requirements:** Lighthouse ≥ 90 all pages.

**Completion criteria:** Performance & SEO pass.

---

## Phase 17: Testing.

**Objectives:**
- Comprehensive testing per TESTING.md.

**Tasks:**
- [ ] Unit tests.
- [ ] Integration tests.
- [ ] E2E tests.
- [ ] Responsive testing.
- [ ] Accessibility testing.
- [ ] Performance testing.

**Dependencies:** Features implemented.

**Expected outcome:** Testing suite passing.

**Completion criteria:** All testing gates pass.

---

## Phase 18: Deployment.

**Objectives:**
- Production deployment.

**Tasks:**
- [ ] Cloudflare deployment config (OpenNext).
- [ ] Custom domain.
- [ ] SSL, DNS, security settings.
- [ ] Monitoring/alerts.

**Dependencies:** All previous phases pass.

**Expected outcome:** Live website.

**Completion criteria:** Production deploy verified.

---

## Phase 19: Launch Checklist.

**Objectives:**
- Final pre-launch verification.

**Tasks:**
- [ ] All pages live and functional.
- [ ] Contact channels (phone, WhatsApp, email) confirmed.
- [ ] Delivery info confirmed (no invented locations).
- [ ] Product data verified by owner.
- [ ] Security headers, backups, monitoring in place.

**Dependencies:** Phase 18.

**Expected outcome:** Ready to launch.

**Completion criteria:** Launch checklist signed off.

---

## Phase 20: Maintenance and Future Improvements.

**Objectives:**
- Ongoing maintenance, future features.

**Tasks:**
- [ ] Add new product categories/brands via admin.
- [ ] Add distribution areas.
- [ ] Add delivery areas.
- [ ] Future: dedicated bulk order management (CRM integration).
- [ ] Future: subscription/regular supply programme (post-launch).

**Dependencies:** Launch complete.

**Expected outcome:** Sustainable long-term process.

**Completion criteria:** Maintenance plan documented.

---

## Phase Summary

| Phase | Name | Launch Critical? |
|-------|------|------------------|
| 1 | Foundation | Yes |
| 2 | Design System | Yes |
| 3 | Base Layouts | Yes |
| 4 | Homepage (incl. Carousel) | Yes |
| 5 | Product Categories | Yes |
| 6 | Catalogue | Yes |
| 7 | Product Details | Yes |
| 8 | About / Who We Serve | Yes |
| 9 | Distribution | Yes |
| 10 | Contact / Form / WhatsApp | Yes |
| 11 | Bulk Enquiry | Yes |
| 12 | Database | Yes |
| 13 | Admin | Yes |
| 14 | Image Upload | Yes |
| 15 | Security | Yes |
| 16 | SEO/Performance | Yes |
| 17 | Testing | Yes |
| 18 | Deployment | Yes |
| 19 | Launch | Yes |
| 20 | Maintenance | No |

## Notes

- Phases build on each other; do not skip ahead without approval.
- Pending items must be confirmed by business owner before content phases.