# A.M. Trading — Deployment

## 1. Architecture

- **Build:** Next.js (App Router) compiled via OpenNext adapter for Cloudflare Workers.
- **Hosting:** Cloudflare Workers (edge, global).
- **Database:** Cloudflare D1 (bound to Worker).
- **Storage:** Cloudflare R2 (product images, bound to Worker).
- **DNS:** Cloudflare.
- **Domain:** [pending — **Pending Business Confirmation**].
- **OpenNext commands:**
  - Build: `npx opennextjs-cloudflare build`
  - Deploy: `npx opennextjs-cloudflare deploy`
  - Preview: `npx opennextjs-cloudflare preview`

## 2. Environments

| Environment | Purpose |
|-------------|---------|
| Local | `wrangler dev` — local Worker with local D1/R2 |
| Preview | GitHub PR preview deployments (Cloudflare Pages/Workers) |
| Production | Live site |

## 3. CI/CD

- **Trigger:** Push to main branch (production), push to any branch (preview).
- **Pipeline (GitHub Actions):**
  1. Install deps
  2. Lint
  3. Type check
  4. Unit tests
  5. Build
  6. Deploy to Cloudflare (via Wrangler or OpenNext deploy command)
- **Secrets:** Stored in GitHub Secrets, passed to build/deploy steps. Never in repo.
- **Tokens:** Least-privilege Cloudflare API tokens (scoped to Pages/Workers + D1 + R2, not Global API Key).

## 4. Required Cloudflare Configuration

- D1 database created, ID in `wrangler.toml` / secrets.
- R2 bucket created, name in `wrangler.toml`.
- Bindings configured: `D1_DATABASE`, `R2_BUCKET`.
- Custom domain added to Cloudflare zone.
- SSL mode: Full.
- HSTS enabled.
- WAF: managed rules enabled.
- Rate limiting rules configured.
- Turnstile / CAPTCHA keys as secrets if used.

## 5. Environment Variables / Secrets

| Secret | Scope | Notes |
|--------|-------|-------|
| `D1_DATABASE_ID` | Worker binding | Non-secret but needed |
| `R2_BUCKET_NAME` | Worker binding | Non-secret |
| `ADMIN_JWT_SECRET` | Worker secret | Strong random |
| `CLOUDFLARE_API_TOKEN` | GitHub Actions secret | Least privilege |
| `CLOUDFLARE_ACCOUNT_ID` | Worker/GitHub | |
| `TURNSTILE_SITE_KEY` | Public | For form spam protection |
| `TURNSTILE_SECRET_KEY` | Worker secret | |

## 6. Deployment Procedure

```bash
# Local dev
wrangler dev

# Build
npx opennextjs-cloudflare build

# Deploy to production
npx opennextjs-cloudflare deploy

# Or preview
npx opennextjs-cloudflare preview
```

## 7. Free-Tier Monitoring

| Service | Free Tier | Monitor |
|---------|-----------|---------|
| Workers | 100k req/day | Workers analytics |
| D1 | Storage + operations | D1 analytics |
| R2 | Storage + egress (free egress) | R2 analytics |

Set up alerts (Cloudflare notifications) when approaching limits.

## 8. Rollback

- Cloudflare Workers: instant rollback to previous version via dashboard or `wrangler rollback`.
- D1: restore from backup (see SECURITY.md, TESTING.md).
- R2: versioned objects — restore specific version.

## 9. Pending Business Information

- Domain name — **Pending Business Confirmation**
- Cloudflare account — **Pending Business Confirmation** (owner must provide or authorize)
- DNS records — **Pending Business Confirmation**

## 10. Production Readiness Checklist (Phase 18 audit)

Verified locally / on temporary preview (not production):
- [x] Hydration gate fixed (`BulkEnquiryProvider` via `useSyncExternalStore`); temporary Worker renders header/main/footer, bulk add + reload persistence verified in Chrome.
- [x] ESLint 0 errors (134 pre-existing warnings remain).
- [x] TypeScript clean; unit tests 58/58; Next + OpenNext builds pass.
- [x] CSP nonce + security headers present on deployed preview.

**Must complete before production deploy (requires owner + Cloudflare dashboard):**
- [ ] `wrangler login` with production account; create D1 `am-trading-db` → set real `database_id` in `wrangler.toml` (currently `placeholder-id`).
- [ ] Apply migrations in order: `0001_initial_schema.sql`, then `0002_image_variants.sql` (non-destructive `ALTER TABLE ADD COLUMN` + indexes).
- [ ] Create R2 buckets `am-trading-images` (+ preview bucket); enable Images binding; verify variant upload/delivery.
- [ ] Set secrets: `ADMIN_JWT_SECRET` (Worker secret), `TURNSTILE_SECRET_KEY`, `CONTACT_WEBHOOK_URL`/`CONTACT_WEBHOOK_SECRET` (Worker secrets).
- [ ] Set vars: `NEXT_PUBLIC_APP_URL` (canonical production origin — drives metadataBase/canonicals/sitemap/JSON-LD/OG), `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_WHATSAPP_NUMBER` (real number once confirmed).
- [ ] Custom domain + DNS (preserve MX/SPF/DKIM/DMARC), SSL Full, HSTS, WAF managed rules.
- [ ] Confirm business details: phone, WhatsApp, email, address, hours, delivery areas (currently placeholders — do not invent).
- [ ] Merge `fix/phase18-next-upgrade` → `main` after review; deploy via `npx opennextjs-cloudflare deploy`.
- [ ] Post-deploy: browser hydration check on production domain, admin login, contact submission, image upload smoke test; configure Cloudflare Web Analytics + alerts.

**Rollback:** `npx wrangler rollback` (previous Worker version); D1 point-in-time restore via Cloudflare dashboard; R2 object versioning if enabled (verify in dashboard — not confirmed active).