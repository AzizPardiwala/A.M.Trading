# A.M. Trading — Architectural and Product Decisions

This file is a record of significant decisions made during development of the A.M. Trading website.

For each decision:

- Decision ID.
- Date.
- Decision title.
- Context and problem.
- Options considered.
- Decision made.
- Reason for choosing it.
- Trade-offs.
- Consequences.
- Final (or subject to review).

If a major architectural decision changes, update this file rather than silently changing the architecture.

---

## Decision 1: Next.js Framework

- **Decision ID:** DEC-001
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** Adopt Next.js with App Router for frontend framework
- **Status:** Confirmed (this is a confirmed decision per project brief; verify before changing)

**Context:** Need a React-based framework with SSR/SSG, routing, API capability, image handling, SEO support, and deployment to Cloudflare Workers.

**Options considered:**

1. Next.js + App Router — SSR/SSG, file-based routing, API routes, Image component.
2. Remix — similar, smaller.
3. Vite + custom backend — more work, no built-in SSR image handling.

**Decision made:** Next.js (latest stable compatible version) with App Router.

**Reason:** Fastest path to required features (SSR/SSG, SEO metadata, image optimization, server actions) within chosen stack.

**Trade-offs:** Framework lock-in; OpenNext compatibility must be verified (see DEC-003).

**Consequences:** Must verify OpenNext adapter compatibility; upgrade path exists.

---

## Decision 2: Cloudflare Workers as Hosting Platform

- **Decision ID:** DEC-002
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** Host on Cloudflare Workers
- **Status:** Confirmed (per project brief)

**Context:** Requirement: free/low recurring cost infrastructure, edge performance, Cloudflare ecosystem.

**Options considered:**

1. Cloudflare Workers + OpenNext.
2. Cloudflare Pages (Workers runtime).
3. Vercel / AWS.

**Decision made:** Cloudflare Workers (via OpenNext).

**Reason:** Edge performance, low cost (free tier), D1 + R2 native integration, Cloudflare DNS/security.

**Trade-offs:** Must verify OpenNext compatibility; D1 is SQLite (limited complex queries); Workers cold starts.

**Consequences:** Architecture must use Workers-compatible APIs only.

---

## Decision 3: OpenNext Adapter for Cloudflare

- **Decision ID:** DEC-003
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** Use OpenNext for Cloudflare deployment
- **Status:** Proposed → Confirmed during Phase 1 (pending verification)

**Context:** Next.js deployment target is Cloudflare Workers.

**Options considered:**

1. OpenNext (official Cloudflare adapter) — recommended.
2. `@cloudflare/next-on-pages`.
3. Cloudflare Pages static + Workers static assets.

**Decision made:** OpenNext (prefer), with fallback to next-on-pages if compatibility issues.

**Reason:** Official adapter alignment.

**Trade-offs:** Adapter maturity; potential framework-version issues.

**Consequences:** Must verify before committing to stack; document in TECH_STACK.md.

---

## Decision 4: Cloudflare D1 as Initial Database

- **Decision ID:** DEC-004
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** Use Cloudflare D1 for initial database
- **Status:** Confirmed (per project brief; pending owner confirmation of data volume)

**Context:** Need relational DB within free tier, Cloudflare ecosystem, edge access.

**Options considered:**

1. Cloudflare D1 (SQLite-based).
2. Cloudflare KV — not relational.
3. External managed Postgres (paid) — rejected for cost.

**Decision made:** Cloudflare D1.

**Reason:** Free tier, relational, serverless, edge.

**Trade-offs:** SQLite limitations; scaling limits; query complexity.

**Consequences:** Keep queries simple; use indexes; migrations via D1.

---

## Decision 5: Cloudflare R2 for Product Image Storage

- **Decision ID:** DEC-005
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** Use Cloudflare R2 for product images
- **Status:** Confirmed (per project brief)

**Context:** Product images must be stored, served, processed; low cost.

**Options considered:**

1. Cloudflare R2 — S3-compatible, zero egress, free tier.
2. Cloudflare Images — built-in transformation (may be paid).
3. KV/Workers storage — not suitable for binary.

**Decision made:** Cloudflare R2.

**Reason:** Zero egress, S3-compatible, edge.

**Trade-offs:** R2 custom domain setup; image transformation via Cloudflare Images (may incur limits/costs) or self-processing.

**Consequences:** Image pipeline uses R2; transformations need review (DEC-005a pending).

---

## Decision 6: No Online Payments in Initial Release

- **Decision ID:** DEC-006
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** No online payment/checkout in initial release
- **Status:** Confirmed (per project brief)

**Context:** Website should focus on wholesale enquiries; online payments out of scope.

**Options considered:**

1. Implement online payments now — scope creep, cost, security complexity.
2. No payments; manual wholesale enquiry flow (WhatsApp/form).

**Decision made:** No payments in initial release.

**Reason:** Out of scope; wholesale pricing negotiated per customer; simpler initial build.

**Trade-offs:** No automated order capture.

**Consequences:** Enquiry-only model; no order management in v1.

---

## Decision 7: Website Focus on Wholesale Enquiries

- **Decision ID:** DEC-007
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** Focus on wholesale enquiries, not ecommerce
- **Status:** Confirmed (per project brief)

**Context:** Business goal is wholesale lead generation, not D2C sales.

**Options considered:**

1. B2B wholesale enquiry platform.
2. B2C storefront.

**Decision made:** B2B wholesale enquiry platform.

**Reason:** Business model; no public pricing; bulk orders via WhatsApp/contact.

**Trade-offs:** No checkout; admin must manage leads manually.

**Consequences:** Enquiry features: WhatsApp deep links, bulk list, contact form.

---

## Decision 8: Semicircular Product Carousel

- **Decision ID:** DEC-008
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** Use semicircular/circular product carousel as signature element
- **Status:** Confirmed (per project brief); feasibility pending design/UX decisions

**Context:** Customer wanted distinctive, premium product presentation.

**Options considered:**

1. Semicircular / curved carousel (signature).
2. Standard linear carousel.
3. Grid-only browsing (simpler).

**Decision made:** Semicircular on desktop; adaptive mobile design.

**Reason:** Signature design element differentiation.

**Trade-offs:** More complex implementation; performance considerations; must not be only browsing method.

**Consequences:** Requires custom carousel implementation; grid must exist too.

---

## Decision 9: Leaflet + OpenStreetMap for Maps

- **Decision ID:** DEC-009
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** Use Leaflet with OpenStreetMap tiles
- **Status:** Confirmed (per project brief)

**Context:** Interactive map for distribution areas.

**Options considered:**

1. Leaflet + OSM.
2. Google Maps (API key, paid).
3. Mapbox (paid).

**Decision made:** Leaflet + OpenStreetMap.

**Reason:** Free, no API key, open-source, suitable.

**Trade-offs:** OSM tile server uptime, no custom styling without custom tiles.

**Consequences:** Use OpenStreetMap standard tiles.

---

## Decision 10: Cloudflare Turnstile for Spam Protection

- **Decision ID:** DEC-010
- **Date:** 2026-11-25 (documented at Phase 0)
- **Title:** Use Cloudflare Turnstile for public form spam protection
- **Status:** Confirmed (recommended by architect; **pending** business owner confirmation)

**Context:** Contact/bulk enquiry forms need spam protection without paid services.

**Options considered:**

1. Cloudflare Turnstile (free).
2. Google reCAPTCHA (free tier but external dependency).
3. Honeypot + rate limiting (minimal).

**Decision made:** Cloudflare Turnstile (with honeypot fallback / rate limiting).

**Reason:** Cloudflare-native, low cost, no third-party dependency.

**Trade-offs:** Requires Cloudflare account integration.

**Consequences:** Form spam protection implemented via Turnstile + rate limiting.

---

## Pending Decisions

| ID | Decision | Status | Required Action |
|----|----------|--------|-----------------|
| PND-01 | Final font pair | Pending | Designer confirms fonts (Phase 2) |
| PND-02 | CSP exact policy | Pending | Security engineer finalises (Phase 15) |
| PND-03 | Image transformation approach (Cloudflare Images vs self-process) | Pending | Tech lead decides (Phase 14) |
| PND-04 | Final brand logo | Pending | Owner provides logo (Phase 2 / Phase 20) |
| PND-05 | Admin role structure | Pending | Owner confirms (Phase 13) |
| PND-06 | Marketing/SEO blog plans | Pending | Out of scope for v1 |

---

## Decision Log Summary

| ID | Decision | Status |
|----|----------|--------|
| DEC-001 | Next.js App Router | Confirmed |
| DEC-002 | Cloudflare Workers hosting | Confirmed |
| DEC-003 | OpenNext adapter | Proposed → verify Phase 1 |
| DEC-004 | Cloudflare D1 database | Confirmed |
| DEC-005 | Cloudflare R2 image storage | Confirmed |
| DEC-006 | No online payments (v1) | Confirmed |
| DEC-007 | Wholesale enquiry focus | Confirmed |
| DEC-008 | Semicircular carousel | Confirmed |
| DEC-009 | Leaflet + OpenStreetMap | Confirmed |
| DEC-010 | Cloudflare Turnstile spam control | Confirmed (pending owner approval) |

---

## How to Update

When a new significant decision is made:

1. Create a new decision entry following the template above.
2. Set status: Confirmed / Proposed / Pending.
3. Add to pending decisions table if not final.
4. Update TECH_STACK.md, SECURITY.md, DESIGN_SYSTEM.md, or other affected docs.
5. Update TASK_TRACKER.md if the decision enables/disables tasks.
---

## Decision 12: Admin Authentication with JWT Sessions and D1 Session Storage

- **Decision ID:** DEC-012
- **Date:** 2026-12-07
- **Title:** Implement admin authentication with JWT sessions and D1-backed session storage with revocation
- **Status:** Confirmed

**Context:** Admin authentication was partially implemented but session revocation was missing. The original implementation used JWT-only sessions without server-side session storage, making logout ineffective (tokens remained valid until expiry).

**Options considered:**
1. JWT-only with short expiry (no revocation)
2. JWT + D1 session storage with revocation
3. Server-side sessions with cookies only

**Decision made:** Option 2 - JWT tokens with D1 session storage (hashed token in `admin_sessions` table), enabling full session revocation on logout.

**Reason:** Provides proper session lifecycle management - logout immediately revokes session, expired sessions are rejected, and revoked sessions cannot be reused.

**Trade-offs:** Additional DB write on login, additional DB lookup on each request (mitigated by index on `token_hash` and `expires_at`). Slightly more complex than pure JWT.

**Consequences:** 
- `admin_sessions` table stores `token_hash` (SHA-256 of JWT) and `expires_at`
- Login creates session record, logout deletes it
- `verifySession` checks D1 for valid/non-expired session before accepting JWT
- Logout deletes session from D1 and clears cookie
- Role-based access (`super_admin` vs `editor`) enforced via `requireAuth` function

---

## Decision 13: CSRF Protection via Double-Submit Cookie Pattern

- **Decision ID:** DEC-013
- **Date:** 2026-12-07
- **Title:** Implement CSRF protection using double-submit cookie pattern for admin state-changing operations
- **Status:** Confirmed

**Context:** Admin state-changing API routes (POST/PUT/DELETE for products, categories, brands) were vulnerable to CSRF attacks. Next.js Server Actions were not used for these APIs.

**Options considered:**
1. Synchronizer token pattern (CSRF token in form + session)
2. Double-submit cookie pattern (cookie + header)
3. SameSite=Strict cookies only

**Decision made:** Double-submit cookie pattern with `csrf_token` httpOnly cookie and `x-csrf-token` header on all admin state-changing routes (POST/PUT/DELETE for products, categories, brands).

**Reason:** Works with SPA architecture and fetch API; cookie automatically sent with requests; header provides second factor; no server-side token storage needed.

**Trade-offs:** Requires JavaScript on client; token must be included in all state-changing requests; fails open if cookie missing (but login sets it).

**Consequences:**
- `csrf_token` httpOnly cookie set on login page load
- `x-csrf-token` header required on all admin POST/PUT/DELETE requests
- `requireCsrf` middleware validates token on all state-changing admin API routes
- Login page retrieves CSRF token via `getCsrfToken()` before form submission

---

## Decision 14: Product Visibility Control via Active Flag

- **Decision ID:** DEC-014
- **Date:** 2026-12-07
- **Title:** Product visibility controlled via `active` boolean flag with filtering in public APIs
- **Status:** Confirmed

**Context:** Products need visibility control without deletion. The database already had `active` boolean on products table, but public APIs didn't filter by it properly.

**Options considered:**
1. Soft delete only (`active = 0`)
2. Active flag with proper filtering in all public APIs
3. Archive table

**Decision made:** Option 2 - `active` flag with proper filtering in all public APIs (`/api/products`, `/api/products/[slug]`, `/api/products/[slug]` product detail page).

**Reason:** Maintains referential integrity; admins can toggle visibility; inactive products hidden from public but manageable in admin.

**Trade-offs:** Must ensure ALL public queries filter by `active = 1`; admin APIs can filter by `active = true/false/all`.

**Consequences:**
- Public `/api/products` filters by `active = 1` by default, with optional `active` query param
- Product detail page returns 404 for inactive products
- Admin product list shows active/inactive filter
- Product create/edit form includes Active checkbox

---

## Decision 15: Featured Product Management

- **Decision ID:** DEC-015
- **Date:** 2026-12-07
- **Title:** Featured product management via boolean flag with dedicated API filtering
- **Status:** Confirmed

**Context:** Homepage carousel needs featured products. Database had `featured` boolean, but admin UI and public API filtering was incomplete.

**Options considered:**
1. Separate `featured_products` table with ordering
2. Boolean flag on products with `featured` filter in API
3. Separate `featured_order` column with carousel management UI

**Decision made:** Option 2 + `featured_order` column - boolean `featured` flag with `featured` filter in public API, plus `featured_order` column for carousel ordering.

**Reason:** Simple implementation; leverages existing schema; admin can toggle featured status in product form; public API supports `featured=true/false` filter.

**Trade-offs:** Manual ordering via `featured_order` column; no drag-and-drop UI yet (planned for Phase 13 enhancement).

**Consequences:**
- Public `/api/products` supports `featured=true/false` filter
- Admin product form has Featured checkbox
- Admin product list shows Featured column with checkmark/X
- Homepage fetches featured products via `featured=true` filter

- **Decision ID:** DEC-011
- **Date:** 2026-11-30
- **Title:** Resolve Phase 5/Phase 7 route conflict by relocating category pages
- **Status:** Confirmed (approved by project owner)

**Context:** Phase 5 built category pages at `/products/[slug]`. Phase 7 requires product detail pages at the same path. Two pages cannot share one dynamic route. `WEBSITE_STRUCTURE.md` sitemap assigns `/products/[slug]` to product details.

**Options considered:**
1. Product details own `/products/[slug]`; categories move to `/products/category/[slug]` (matches documented sitemap).
2. Product details at `/products/item/[slug]`; leave categories (deviates from sitemap).
3. Business owner input on URL structure.

**Decision made:** Option 1.

**Reason:** `WEBSITE_STRUCTURE.md` is source of truth; product details belong at `/products/[slug]`.

**Trade-offs:** Phase 5 category URLs changed; old URLs 404 (no redirect — would conflict with product route).

---

## Decision 16: Image Variant Generation via Cloudflare Images Binding

- **Decision ID:** DEC-016
- **Date:** 2026-12-10
- **Title:** Generate image variants on upload using the Cloudflare Images binding (`env.IMAGES`) in workerd, storing WebP thumbnails (200px), medium (600px), and large (1200px) alongside the original in R2 with metadata in D1.

**Context:** Phase 14 requires three responsive image variants per upload. The initially planned `@img/sharp-wasm32` package is incompatible with Cloudflare Workers (workerd) — `ReferenceError: __dirname is not defined` at runtime. A native Workers-compatible solution was required.

**Options considered:**
1. `@img/sharp-wasm32` — discarded: cannot run in workerd.
2. Cloudflare Images binding (`env.IMAGES`) — native to workerd, zero deps, on-the-fly WebP transform with quality control.
3. Separate Node.js batch job generating variants offline — higher operational complexity, latency between upload and variant availability.
4. Cloudflare Images product (paid) — distinct from the binding; would require separate account config and DNS.

**Decision made:** Option 2 — Cloudflare Images binding (free tier, included with Workers). On upload, the original is stored in R2; then three WebP variants (200/600/1200px width, fit:inside, quality 80/85/90) are generated via `env.IMAGES.input(buffer).transform({width}).output({format:'image/webp',quality})`, uploaded to R2, and their keys/dimensions recorded in `product_images` columns `variant_thumb_key`, `variant_medium_key`, `variant_large_key` plus width/height. Variant generation is best-effort: if the binding is unavailable or a transform fails, the original upload still succeeds and variant columns remain `NULL`.

**Reason:** Native to workerd, zero additional dependencies, produces correct aspect-ratio-preserving WebP output, zero ongoing cost within Workers free tier. Aligns with existing R2/D1 architecture.

**Trade-offs:** Variant dimensions are derived from the transformed output (WebP VP8/VP8L header parse); if the binding is missing (e.g., preview env without IMAGES binding), original upload succeeds but variants are skipped. No paid service required.

**Consequences:**
- Upload API returns `variants` array in response with per-variant metadata.
- Public delivery `/api/images/[id]?variant=thumb|medium|large` serves the variant from R2 with `image/webp` content type and long-term cache headers; falls back to original if requested variant missing.
- Replace regenerates all variants for the new image; Delete removes original + all variant objects from R2 before dropping the D1 row.
- Admin gallery lists each image with variant presence indicators.

**Consequences:** Category links updated in `CategoryShowcase.tsx` and `CategoryContentClient.tsx`. `Product` gained `slug` field. Old `[slug]/CategoryContent.tsx` + `CategoryDetails.tsx` removed (orphaned duplicates).

---

## Decision 17: Nonce-Based CSP via Next.js Proxy (Phase 15)

- **Decision ID:** DEC-017
- **Date:** 2026-12-10
- **Title:** Enforce a restrictive nonce-based Content-Security-Policy and security headers via `src/proxy.ts` (Next.js 16 proxy), plus double-submit CSRF on the public contact form.

**Context:** Phase 15 requires CSP + security headers completion. Next.js 16 renamed middleware to `proxy.ts`; nonces require dynamic rendering on nonce-protected pages, which the current OpenNext/workerd setup provides via the proxy. The contact form had rate limiting, honeypot, and Turnstile but no CSRF token.

**Options considered:**
1. Static CSP in `next.config.js` headers with `'unsafe-inline'` scripts — simple but weak (any inline script executes).
2. Nonce-based CSP via proxy with `'strict-dynamic'` — per-request random nonce, scripts loaded by nonce-bearing scripts inherit trust; strongest without `'unsafe-inline'`/`'unsafe-eval'`.
3. Hash-based CSP — brittle with dynamically generated chunks.

**Decision made:** Option 2. `src/proxy.ts` generates a per-request nonce, sets `Content-Security-Policy` with `script-src 'self' 'nonce-<nonce>' 'strict-dynamic' https://challenges.cloudflare.com` (plus `style-src 'unsafe-inline'` for inline style attributes, Google Fonts origins, OSM tile `img-src`, and Turnstile `connect-src`/`frame-src`), and sets HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, and Permissions-Policy. Contact form gains a double-submit token (`GET /api/contact/csrf-token` → HttpOnly cookie + JSON token → `x-contact-csrf-token` header, constant-time validated before rate limiting).

**Reason:** Nonce + strict-dynamic satisfies Next.js guidance for production without `'unsafe-eval'` ('unsafe-eval' only in development for React debug). Proxy matcher excludes APIs/static, which retain the `next.config.js` header baseline.

**Trade-offs:** `style-src 'unsafe-inline'` remains because the codebase uses inline `style={{}}` attributes and some builds inject inline style tags; removing it requires auditing every inline style (deferred). `img-src https:` is broad but required for product images and OSM subdomains; tighten if images move to a dedicated subdomain.

**Consequences:**
- All page responses carry CSP + HSTS + frame/nosniff/referrer/permissions headers.
- Contact submissions without a valid token return 403 before any other check.
- Turnstile, Google Fonts, OSM tiles, and `/api/images` delivery continue to work under the policy (verified in workerd).
