# A.M. Trading — Task Tracker

**Source of truth for development progress.**

Status legend: Not started / In progress / Completed / Blocked.

| Phase | Task | Status | Dependencies | Notes |
|-------|------|--------|-------------|-------|
| 1 | Scaffold Next.js + TypeScript + Tailwind | Completed | — | App Router |
| 1 | Cloudflare Workers + D1 + R2 via OpenNext | Completed | Task 1 | |
| 1 | GitHub + CI skeleton | Not started | Task 1 | |
| 1 | Local dev (wrangler, .env.example) | Completed | Task 1 | |
| 1 | Create AGENTS.md | Completed | — | Project instructions |
| 1 | Create README.md | Completed | — | Project overview |
| 1 | Create PROJECT_VISION.md | Completed | — | Business context & vision |
| 1 | Create BUSINESS_REQUIREMENTS.md | Completed | — | Functional & non-functional reqs |
| 1 | Create DESIGN_SYSTEM.md | Completed | — | Brand palette, components, carousel |
| 1 | Create WEBSITE_STRUCTURE.md | Completed | — | Pages, sitemap, admin routes |
| 1 | Create FEATURES.md | Completed | — | Enquiry, bulk list, contact form |
| 1 | Create PRODUCT_CATALOGUE.md | Completed | — | Data model, queries, images |
| 1 | Create TECH_STACK.md | Completed | — | Stack, constraints, compatibility |
| 1 | Create SECURITY.md | Completed | — | Auth, uploads, CSP, secrets |
| 1 | Create DATABASE_SCHEMA.md | Completed | — | D1 tables, indexes, migrations |
| 1 | Create ADMIN_DASHBOARD.md | Completed | — | Dashboard specification |
| 1 | Create SEO_AND_PERFORMANCE.md | Completed | — | Targets, strategies, checklists |
| 1 | Create DEPLOYMENT.md | Completed | — | Architecture, CI/CD, rollback |
| 1 | Create DEVELOPMENT_ROADMAP.md | Completed | — | 20 phases with dependencies |
| 1 | Create TASK_TRACKER.md | Completed | — | Task tracking |
| 1 | Create DECISIONS.md | Completed | — | Architectural decisions log |
| 1 | Create TESTING.md | Completed | — | Test strategy, pre-launch checklist |
| 1 | Create CONTENT_GUIDELINES.md | Completed | — | Tone, style, prohibited content |
| 1 | Create ASSET_GUIDELINES.md | Completed | — | SVG, icons, photography, security |
| 2 | Design tokens (Tailwind config) | Completed | Task 1 | Brand colours |
| 2 | Fonts | Completed | Task 2 | next/font (Playfair Display + DM Sans) |
| 2 | Core components (Button, Card, Container, Input) | Completed | Task 2 | UI primitives |
| 2 | ProductCard | Completed | Task 5 | Product display with WhatsApp CTA |
| 2 | CTAButton | Completed | Task 5 | Covered by Button variant |
| 2 | Section primitives (Section, SectionHeader, SectionContent) | Completed | Task 6 | Layout primitives |
| 2 | Heading primitives (Heading, DisplayText, Text) | Completed | Task 6 | Typography primitives |
| 2 | Framer Motion setup | Completed | Task 7 | Animation utilities with reduced-motion |
| 2 | Product filtering foundations | Completed | Task 8 | ProductFilters component + hook |
| 3 | Responsive header + nav | Completed | Phase 2 | Header component |
| 3 | Footer | Completed | Phase 2 | Footer component |
| 3 | Global layout + metadata | Completed | Phase 2 | Root layout with SEO |
| 4 | Hero section | Completed | Phase 4 | Hero component with badge, headline, CTAs, trust indicators |
| 4 | Category showcase | Completed | Phase 4 | Category grid with 7 documented categories, hover animations |
| 4 | Signature carousel (desktop + mobile) | Completed | Phase 4 | Semicircular desktop carousel with 3D transforms, mobile adaptive carousel |
| 4 | Featured products | Completed | Phase 4 | ProductCard reuse, 6 featured products with placeholders |
| 4 | Who We Serve section | Completed | Phase 4 | 6 documented customer types with icons and descriptions |
| 4 | About intro | Completed | Phase 4 | Two-column layout with story and approach, no fabricated history |
| 4 | Distribution teaser | Completed | Phase 4 | Network in development teaser, no invented UK coverage |
| 4 | Contact CTA | Completed | Phase 4 | Dual-column with placeholder contact info and enquiry form |
| 5 | Category page layouts | Completed | Phase 5 | Relocated to `/products/category/[slug]` (DEC-011) |
| 5 | Category filtering components | Completed | Phase 5 | ProductFilters component with search, category/brand filters, sort |
| 5 | Category navigation UI | Completed | Phase 5 | Breadcrumbs, related categories, category cards with links |
| 5 | Category overview page | Completed | Phase 5 | `/products` page with category grid and navigation |
| 5 | Dynamic category pages | Completed | Phase 5 | 7 static pages at `/products/category/[slug]` (migrated DEC-011) |
| 5 | Category data structure | Completed | Phase 5 | Centralized `lib/categories.ts` with 7 documented categories |
| 5 | Category page metadata | Completed | Phase 5 | Dynamic metadata, breadcrumbs, SEO |
| 5 | Breadcrumb navigation | Completed | Phase 5 | Home → Products → Category |
| 6 | Product listing page | Not started | Phase 5 | |
| 6 | Search | Not started | Phase 6 | |
| 6 | Category/brand filters | Not started | Phase 6 | |
| 6 | Product cards | Not started | Phase 6 | |
| 6 | Bulk enquiry selection | Not started | Phase 6 | |
| 6 | WhatsApp deep links | Not started | Phase 6 | |
| 7 | Product detail page | Completed | Phase 7 | `/products/[slug]` server + ProductDetailClient |
| 7 | Related products | Completed | Phase 7 | Same-category, 4 max, with View All |
| 7 | Packaging/specs display | Completed | Phase 7 | Conditional render, placeholders marked |
| 7 | WhatsApp + bulk add on detail | Completed | Phase 7 | WhatsApp deep link + bulk toggle (client state) |
| 8 | About page | Completed | Phase 8 | `/about` — owner content pending, no invented facts |
| 8 | Who We Serve | Completed | Phase 8 | `/who-we-serve` — 6 documented segments |
| 9 | Leaflet + OSM integration | Completed | Phase 3 | Leaflet + OSM map with OpenStreetMap tiles |
| 9 | Distribution areas | Completed | Phase 9 | D1 integration with parameterized query; active areas from distribution_areas table; empty state when no confirmed areas; safe DB error UI. **Limitation:** Database failure UI catch block inspected; deliberate D1 binding failure not tested in live Worker runtime. |
| 10 | Contact page | Completed | Phase 8 | `/contact` page with phone, WhatsApp, email, address, business hours, map link |
| 10 | Contact form + spam protection | Completed | Phase 10 | Full enquiry form with client/server validation, honeypot, rate limiting (D1-backed atomic, 5 req/15min), Turnstile integration (client + server with action/hostname/challenge_ts validation) |
| 10 | Email/webhook delivery | Completed | Phase 10 | POST `/api/contact` route with D1 storage + webhook delivery (retry/backoff, timeout, Bearer auth); requires CONTACT_WEBHOOK_URL env var; returns 200 with warning on webhook failure, 502 only if D1 fails |
| 10 | Admin notification | Completed | Phase 10 | Webhook payload includes metadata for admin notification; requires webhook endpoint configuration; no admin email invented |
| 10 | WhatsApp integration | Completed | Phase 10 | Consistent WhatsApp links with product-specific messages; disabled when placeholder number; safe URL encoding |
| 11 | Bulk enquiry list UI | Completed | Phase 6 | Shared state via Context API + localStorage |
| 11 | WhatsApp bulk submit | Completed | Phase 11 | Pre-filled message with product details, quantities; disabled for placeholder number |
| 11 | Contact-form bulk submit | Completed | Phase 10, Phase 11 | Uses existing `/api/contact` with `bulkEnquiry: true` flag |
| 11 | Bulk list UI (selection, quantities) | Completed | Phase 6 | Sidebar panel with quantity controls, remove, clear all |
| 11 | Submission via WhatsApp (pre-filled message) | Completed | Phase 11 | Pre-filled message with all selected products, quantities, business details |
| 11 | Submission via contact form | Completed | Phase 10, Phase 11 | Uses existing `/api/contact` with `bulkEnquiry: true` flag |
| 11 | Admin aggregation view (future) | Not started | Phase 11 | To be implemented in Phase 13 |
| 11 | Rate limiting (5 req/15min per IP) | Completed | Phase 11 | D1-backed atomic upsert, returns 429 with Retry-After |
| 11 | Duplicate prevention (1-hour window) | Completed | Phase 11 | SQLite UTC datetime comparison, returns 409 Conflict |
| 11 | Turnstile CAPTCHA integration | Completed | Phase 11 | Client widget + server verification with action/hostname/challenge_ts validation |
| 11 | Webhook delivery with retry/backoff | Completed | Phase 11 | 3 retries with exponential backoff, 10s timeout, Bearer auth |
| 11 | Duplicate prevention (1-hour window) | Completed | Phase 11 | SQLite UTC datetime comparison, returns 409 Conflict |
| 11 | Idempotency key generation | Completed | Phase 11 | SHA256 of email+name+business+message, 1-hour window |
| 12 | D1 migration (v001) | Completed | Phase 1 | Migration file created |
| 12 | Seed categories/brands | Completed | Phase 12 | 7 categories, 7 brands seeded from placeholder data |
| 12 | Product read APIs | Completed | Phase 12 | `/api/products` (list with filters/pagination) and `/api/products/[slug]` (detail with related products) |
| 12 | Seed products | Completed | Phase 12 | 8 products seeded from placeholder data |
| 13 | Admin auth + login | Completed | Phase 12 | Login page, JWT sessions, session revocation, rate limiting |
| 13 | Product CRUD UI | Completed | Phase 12 | Product list, create, edit, delete, filters, pagination, modal form |
| 13 | Category/brand management | Completed | Phase 12 | Category/brand CRUD pages with API routes |
| 13 | Featured management | Completed | Phase 12 | Featured checkbox in product form, featured filter, featured products API |
| 13 | Visibility control | Completed | Phase 12 | Active/inactive toggle in product/category/brand forms, active filter |
| 14 | R2 setup | Completed | Phase 12 | Configured in wrangler.toml with bucket_name = "am-trading-images" |
| 14 | Upload + validation | Completed | Phase 14 | POST /admin/api/images with magic bytes validation (JPEG/PNG/WebP), 5MB limit, SVG rejection. Verified in workerd: JPEG/PNG accepted, SVG/bad-magic/oversize rejected, unauth 401, missing CSRF 403 |
| 14 | SVG rejection | Completed | Phase 14 | SVG files rejected via magic bytes detection |
| 14 | Variant generation | Completed | Phase 14 | Cloudflare Images binding (DEC-016). Thumb 200px, medium 600px, large 1200px WebP generated on upload/replace and stored in R2 with D1 keys/dimensions. Verified in workerd: 800×600 PNG → 200×150 / 600×450 / 800×600 WebP. sharp-wasm32 incompatible (workerd `__dirname` ReferenceError) |
| 14 | Image display | Completed | Phase 14 | Public delivery via GET /api/images/[id] (D1-validated, active products only). Product APIs return primary_image URL. Frontend uses /api/images/<id>?variant=thumb/medium with placeholder fallback |
| 14 | Admin image gallery | Completed | Phase 14 | /admin/images page: list/filter by product, upload, preview, set primary (PATCH), replace (PUT), delete (DELETE) with R2+D1 cleanup |
| 14 | CSRF token delivery | Completed | Phase 14 | GET /admin/api/csrf-token returns token to authenticated browser; cookie stays HttpOnly; double-submit verified in workerd |
| 15 | Security headers / CSP | Completed | Phase 12 | Nonce-based CSP via `src/proxy.ts` (DEC-017): `script-src 'nonce-<uuid>' 'strict-dynamic'`, Turnstile/Google Fonts/OSM origins, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy. Verified in workerd on `/`, `/admin`, `/products`, `/products/[slug]`. Docs: SECURITY.md §9, DECISIONS.md DEC-017 |
| 15 | Rate limiting | Completed | Phase 12 | D1-backed atomic upsert: contact 5req/15min + login 5req/15min, 429 + Retry-After. CSRF runs before rate limit so forged requests cannot burn budget (Phase 15) |
| 15 | Spam protection | Completed | Phase 12 | Turnstile with action/hostname/challenge_ts validation + honeypot + duplicate (1h) + idempotency key. Contact CSRF double-submit (DEC-017) |
| 15 | Session hardening | Completed | Phase 12 | JWT + D1 revocation, HttpOnly/Secure/SameSite=Lax session cookie, expiring sessions, inactive-user rejection, role enforcement (super_admin/editor). Verified in workerd |
| 15 | Secrets management | Completed | Phase 12 | No secrets in client code; only `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is public. Secrets via `.env.local` / Worker vars, `.env.example` documents required vars; `.gitignore` covers `.env*` |
| 15 | D1 query parameterization | Completed | Phase 12 | All D1 queries use `?` bindings via `.prepare().bind()`; no string concatenation of user input found in audit grep. Fixed pre-existing count-query binding bug in `/api/products` (Phase 14) |
| 15 | Admin auth tests | Completed | Phase 15 | Verified in workerd: unauth 401, missing/invalid CSRF 403, valid token 200, image delivery gated by active product, CSP on admin pages. CSRF endpoint no longer returns 500 on missing token (dual code path) |
| 16 | Metadata per page | Completed | Phase 4 | All pages: title/description/alternates/canonical; product detail from D1 via absolute fetch with env fallback; category pages with breadcrumb JSON-LD; admin noindex. Verified: 200 on all pages, titles correct, canonicals present. |
| 16 | Sitemap + robots.txt | Completed | Phase 4 | `src/app/sitemap.ts` (static + category + product pages from D1) and `src/app/robots.ts` (admin/api disallow). Verified 200 XML + correct Disallow/Allow. |
| 16 | Structured data | Completed | Phase 4 | JSON-LD Organization (layout), Product + BreadcrumbList (detail), BreadcrumbList (category), all via `dangerouslySetInnerHTML` with server-side constants. Verified 2 ld+json on detail, 1 on category, 1 on home. |
| 16 | OG tags | Completed | Phase 4 | Per-page OG/Twitter with page-specific title/description/image; canonical alternates on all pages; 1200×630 PNG og-image asset in public. Verified meta tags on home, about, contact, distribution, who-we-serve, products, category, detail. |
| 16 | Lighthouse ≥ 90 | Completed | Phase 4 | Actual Lighthouse audits (Chrome headless, workerd localhost): all pages ≥90 every category. Home/About/Contact/Who/Distribution/Products/Category: Perf 100, A11y 95, BP 96, SEO 100. Detail: Perf 100, A11y 95, BP 96, SEO 91. See TESTING.md §2.15.2. |
| 17 | Unit tests | Not started | All | |
| 17 | Integration tests | Not started | All | |
| 17 | E2E tests | Not started | All | |
| 17 | Responsive tests | Not started | All | |
| 17 | Accessibility tests | Not started | All | |
| 17 | Security tests | Not started | Phase 15 | |
| 18 | Production deploy (OpenNext) | In progress | Phase 17 | Pre-prod readiness: ESLint 0 errors, FeaturedProducts bulk wired, hydration gate fixed, temporary Worker verified (header/main/footer render, bulk persistence). Branch `fix/phase18-next-upgrade` not merged. Production deploy pending domain/D1/secrets approval. |
| 18 | Custom domain + SSL | Not started | Phase 18 | |
| 18 | Monitoring/alerts | Not started | Phase 18 | |
| 19 | Launch checklist | Not started | Phase 18 | |
| 20 | Maintenance plan | Not started | Phase 19 | |

---

## Status Definitions

- **Not started:** Not yet begun.
- **In progress:** Actively being worked on.
- **Completed:** Implemented and verified.
- **Blocked:** Waiting on dependency (e.g., business confirmation, external access).

Do not mark tasks completed unless implemented and verified.