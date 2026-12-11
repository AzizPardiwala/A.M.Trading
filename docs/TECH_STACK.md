# A.M. Trading — Tech Stack

## 1. Frontend

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | Next.js (App Router) | SSR, SSG, API routes, file-based routing |
| UI library | React | Required by Next.js |
| Language | TypeScript | Type safety, IDE support |
| Styling | Tailwind CSS | Utility-first, consistent design tokens |
| Animation | Framer Motion | Smooth, performant animations; reduced-motion aware |
| Maps | Leaflet + OpenStreetMap | Free, no API key, open-source |

## 2. Backend / Infrastructure

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Hosting | Cloudflare Workers | Edge runtime, global distribution, free tier |
| Database | Cloudflare D1 | SQLite at edge, relational, free tier |
| File storage | Cloudflare R2 | S3-compatible, zero egress, free tier |
| DNS | Cloudflare | Free, fast, integrated |
| Security | Cloudflare | WAF, rate limiting, bot protection |

## 3. Deployment

- **Adapter:** OpenNext (Cloudflare-compatible adapter for Next.js)
- **Build:** `npx opennextjs-cloudflare build`
- **Deploy:** `npx opennextjs-cloudflare deploy`
- **Preview:** `npx opennextjs-cloudflare preview`
- **CI/CD:** GitHub Actions → Cloudflare Workers deploy
- **Domain:** Custom domain via Cloudflare DNS

## 4. Development Tools

| Tool | Purpose |
|------|---------|
| Git + GitHub | Version control, collaboration |
| Node.js LTS | Build environment |
| pnpm or npm | Package management (decide in Phase 1) |
| Wrangler CLI | Cloudflare local dev + deploy |
| ESLint + Prettier | Code quality |
| Vitest or Jest | Unit testing |
| Playwright | E2E testing (future) |

## 5. Free-Tier Constraints

| Service | Free Tier (qualitative) |
|---------|------------------------|
| Cloudflare Workers | 100,000 requests/day (plan-dependent) |
| Cloudflare D1 | Limited storage (plan-dependent), read/write ops |
| Cloudflare R2 | Limited storage, free egress |
| Leaflet + OSM | Unlimited (community tiles) |

**Note:** Free tiers are not unlimited. Monitor usage. Document limits in DEPLOYMENT.md. Upgrade only when justified and documented in DECISIONS.md.

## 6. Compatibility Verification

Before committing to OpenNext + Next.js + Cloudflare:

1. Verify OpenNext supports the chosen Next.js version.
2. Verify D1 bindings work with OpenNext adapter.
3. Verify R2 bindings work with OpenNext adapter.
4. Test ISR/SSR behaviour on Workers runtime.
5. Confirm no Node.js-only APIs are required at edge.

If incompatible, document the alternative in DECISIONS.md and update this file.

## 7. What We Do NOT Use

- No traditional ecommerce platforms (Shopify, WooCommerce, etc.)
- No online payment gateways
- No customer account systems for public users
- No paid third-party APIs unless justified in DECISIONS.md
- No unnecessary dependencies — every package needs a reason

## 8. Cost Profile

| Item | Cost |
|------|------|
| Cloudflare Workers | Free tier |
| Cloudflare D1 | Free tier |
| Cloudflare R2 | Free tier |
| Leaflet + OSM | Free |
| Domain | ~$10-15/year (primary initial expense) |
| GitHub | Free for public repos |

**Target:** Recurring infrastructure cost near zero within free-tier limits.