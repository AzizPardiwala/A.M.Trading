# A.M. Trading — Security Requirements

Security must be integrated into the architecture and implementation, not added at the end.

## 1. Admin Authentication & Authorization

- Admin login required for all admin routes.
- **Server-side authentication and authorization** — never client-side only.
- Do not rely on hidden admin URLs for security.
- **Least privilege:** admin users have roles (e.g., Super Admin, Editor) — authorizer enforced server-side.
- Session management: secure cookies, httpOnly, secure, SameSite=Strict.
- Session expiry; re-authentication for sensitive operations (image upload, destructive actions).
- **Session revocation implemented:** JWT tokens stored as SHA-256 hashes in `admin_sessions` D1 table; logout deletes server-side session record; `verifySession` checks D1 for valid/non-revoked session; `admin_sessions` table has index on `token_hash` and `expires_at` for efficient lookups.

## 2. Database Security

- **Parameterized queries only.** No SQL string concatenation.
- Use prepared statements / ORM bindings — never string-interpolate user input into SQL.
- D1 access via server-side only — never from client.

## 3. API Security

- Public APIs: read-only product/catalogue endpoints. No write endpoints for public users.
- Admin APIs: authenticated + authorized server-side.
- Rate limiting on public endpoints (e.g., contact form, enquiry submissions).
- CSRF protection where relevant (state-changing forms; Next.js Server Actions have protection, but verify).

## 4. Input Validation

- Server-side validation for all user inputs.
- Email, phone, WhatsApp format validation (regex).
- Business name, name fields — required, length limits, sanitization.
- Delivery location — free text / map selection, validated.
- Quantity — numeric, positive, bounded (e.g., max 10,000).
- Content-Security-Policy, XSS prevention.

## 5. Cross-Site Scripting (XSS)

- Avoid `dangerouslySetInnerHTML` unless carefully reviewed and sanitized.
- Sanitize any rich-text description before rendering (if used).
- Use React's default text escaping — never bypass it without explicit sanitization pipeline.

## 6. Cross-Site Request Forgery (CSRF)

- Apply where relevant (admin state-changing requests, public form submissions).
- Use secure methods (POST for submissions), same-origin protection.
- **Implemented (admin):** Double-submit cookie pattern with `csrf_token` cookie and `x-csrf-token` header on all admin state-changing API routes (POST, PUT, DELETE for products, categories, brands).
- **Implemented (contact, Phase 15):** Double-submit on the public contact form. `GET /api/contact/csrf-token` sets an HttpOnly `contact_csrf_token` cookie (SameSite=Strict, 1-day) and returns the token in JSON; the client stores it in memory and sends `x-contact-csrf-token`. Server validates cookie/header pair constant-time **before** rate limiting (so forged requests cannot burn the victim's budget). Missing/invalid → 403. Honeypot, Turnstile, validation, and duplicate/idempotency checks are unchanged and run after CSRF.

## 7. File Upload Security

- Restrict uploads to image formats: JPEG, PNG, WebP (accept).
- **Reject SVG** unless a specific, carefully secured requirement justifies it.
- Max file size: 5MB (configurable).
- Content validation: check actual file content (magic bytes), not just extension/MIME.
- Image processing for variants (e.g., Cloudflare Images or sharp on server).
- Store files in R2 with appropriate permissions (least privilege).
- Public read-only for product images; private write for admin uploads.

**Implemented (Phase 14, DEC-016):** All admin image write routes (`POST` upload, `PUT` replace, `PATCH` primary, `DELETE`) require an authenticated admin session **and** a valid double-submit CSRF token (`x-csrf-token` header, token delivered via `GET /admin/api/csrf-token`; cookie stays HttpOnly). Missing/invalid CSRF → 403; unauthenticated → 401. Uploads are validated server-side by magic bytes (unknown format rejected, never defaulted to JPEG) and size (5MB); object keys and MIME types are derived from the detected format, never from the client-supplied filename. Variants are generated via the Cloudflare Images binding in workerd (sharp-wasm is incompatible). Public delivery (`GET /api/images/[id]`) validates the image ID against D1 and requires the parent product to be active; arbitrary R2 keys are never exposed. Replace/delete remove the original and every variant object from R2; delete is idempotent and promotes the next image to primary.

## 8. Rate Limiting & Spam Protection

- Rate limit public endpoints (contact form, enquiry submissions, product search).
- Spam protection: CAPTCHA (e.g., Cloudflare Turnstile) or equivalent on public forms.
- Honeypot fields for contact/bulk enquiry forms.
- Validate time between submissions.

## 9. Secure HTTP Headers & CSP

- HTTPS only (enforced via Cloudflare / headers config).
- Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline'? → prefer strict (hash/nonce) if possible.
- X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- Security headers via Cloudflare or Next.js headers config.

**Implemented (Phase 15, DEC-017):** `src/proxy.ts` (Next 16 proxy replacing middleware) sets a nonce-based CSP on all page responses plus HSTS (2 years, includeSubDomains, preload), X-Frame-Options DENY, nosniff, Referrer-Policy, and a deny-all Permissions-Policy; `X-Content-Type-Options`, `X-Frame-Options`, and `Referrer-Policy` also remain in `next.config.js` as a baseline for API/static routes. Final policy: `default-src 'self'; script-src 'self' 'nonce-<nonce>' 'strict-dynamic' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' blob: data: https: *.tile.openstreetmap.org; connect-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`. Notes: no `'unsafe-eval'` in production (dev-only); `style-src 'unsafe-inline'` is retained because the codebase uses inline `style={{}}` attributes (React style objects do not require it, but Google Fonts preload/Tailwind inject inline style tags in some builds); `img-src https:` covers product images served from `/api/images` and OSM subdomains. API routes are excluded from proxy CSP (matcher excludes `/api`) and rely on the `next.config.js` header baseline — JSON API responses do not need a page CSP.

## 10. Secrets Management

- Store secrets in Cloudflare Workers secrets / environment variables.
- Never commit secrets to repo.
- Never expose Cloudflare Global API Keys; use restricted tokens and secret bindings.
- Do not expose D1 credentials in frontend code.

## 11. Cloudflare Security

- WAF rules (managed or custom).
- Rate limiting via Cloudflare.
- Bot fight mode / managed challenge.
- Zone settings: HTTPS enforcement, minimum TLS version, SSL mode (full).
- R2 bucket permissions: least privilege (admin write, public read for product images).

## 12. Logging & Monitoring

- Server-side logging of admin actions and public submissions.
- No PII in verbose logs without need.
- Monitor for suspicious activity (failed logins, rate limit hits).

## 13. Backups & Recovery

- D1: automated daily backups (Cloudflare) or logical backup strategy.
- R2: versioning enabled.
- Point-in-time recovery / restore testing.
- Document backup and recovery procedures (see TESTING.md).

## 14. Dependency Vulnerabilities

- Regular `npm audit` / Dependabot scanning.
- Patch critical vulnerabilities within 72 hours.
- Vet new dependencies before adding.

## 15. Deployment Security

- Staging environment before production.
- Preview deployments for PRs.
- Deploy via CI/CD with least-privilege tokens.
- Post-deploy security header verification.

## 16. Incident Response

- Incident response plan documented (short version in TESTING.md).
- Immediate containment steps.
- Rotate secrets if compromised.
- Notify stakeholders.

## 17. Non-Negotiables

- Do not claim website is "unhackable" — goal is to reduce attack surface, prevent common vulnerabilities, protect data, limit damage, provide recovery.
- Public users must never have permission to modify the database or upload files directly without authorization.

---

**Security decisions to be made (tracked in DECISIONS.md):**
- Specific CSP policy details — **Resolved (DEC-017, Phase 15)**.
- Turnstile vs reCAPTCHA for spam — **Pending decision** (recommend Cloudflare Turnstile for zero cost).