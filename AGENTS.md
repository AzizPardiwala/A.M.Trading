# A.M. Trading — AGENTS.md

This file is the permanent instruction file for any AI coding agent, developer, or contributor working on the A.M. Trading website.

## Role

You are working on a professional, premium, responsive wholesale food distribution website for A.M. Trading, a family-owned food products wholesaler supplying bakeries, cafes, restaurants, hotels, catering businesses, and food retailers.

This is NOT a traditional ecommerce website. There is no checkout, no online payment, and no public pricing in the initial release. The site showcases products, builds trust, and generates wholesale enquiries.

## Core Rules (read before every change)

1. **Read project documentation before making significant changes.** Start with AGENTS.md, then the relevant docs/ file for the area you're touching. Do not invent architecture or design.
2. **Follow the documented architecture.** The tech stack, database schema, and deployment target are defined in docs/. Do not deviate without approval.
3. **Follow the design system.** Brand colours, typography, spacing, and component standards live in docs/DESIGN_SYSTEM.md. Do not drift from them.
4. **Follow cybersecurity requirements.** docs/SECURITY.md defines authentication, authorization, input validation, file upload security, rate limiting, CSP, secrets management, and more. Security is architecture, not an afterthought.
5. **Respect the roadmap.** docs/DEVELOPMENT_ROADMAP.md defines phases and order. Do not skip ahead.
6. **Check the task tracker.** docs/TASK_TRACKER.md is the source of truth for progress. Update it after completing work. Never mark a task completed unless it is implemented and verified.
7. **Never claim unverified tasks are completed.** If you haven't built and tested it, it's not done.
8. **Avoid unnecessary changes.** Do not redesign existing components without a clear reason. Do not overwrite working functionality unnecessarily.
9. **Avoid introducing paid services.** Do not silently add paid APIs, paid infrastructure, or paid dependencies without explicit permission. Prefer free-tier options within documented limits.
10. **Avoid exposing secrets.** No database credentials, API tokens, or Cloudflare keys in frontend code. Use server-side bindings and environment variables.
11. **Verify code before finishing.** Type-check, lint, and test desktop and mobile responsive behaviour. Verify accessibility basics.
12. **Maintain accessibility.** Semantic HTML, keyboard navigation, visible focus states, alt text, aria labels, reduced-motion support.
13. **Update documentation when architecture or requirements change.** If a decision changes, update docs/DECISIONS.md and the affected docs/ file.
14. **Ask before making significant architectural changes.** Do not replace the project's stack without approval.
15. **Explain changes in understandable language.** Document what changed, why, and where.

## Tech Stack (do not deviate without approval)

- Next.js, React, TypeScript, Tailwind CSS
- Framer Motion (suitable animations only)
- Cloudflare Workers hosting
- Cloudflare D1 database
- Cloudflare R2 for product image storage
- Leaflet + OpenStreetMap for maps
- OpenNext (Cloudflare-compatible adapter) — verify compatibility before committing

## Security Non-Negotiables

- All admin operations authenticated and authorized server-side.
- No hidden admin URLs for security.
- Parameterized database queries only. No SQL concatenation.
- No `dangerouslySetInnerHTML` without review and sanitization.
- File uploads restricted to appropriate image formats, sizes, and content.
- Reject SVG uploads unless a carefully secured requirement justifies them.
- Do not trust file extensions or client-provided MIME types.
- Rate limiting on forms and API endpoints.
- Secure HTTP headers and Content Security Policy.
- HTTPS everywhere.
- Least privilege everywhere. Public users cannot modify the database or upload files.

## Business Information Rule

Do not invent business information: no phone numbers, emails, addresses, delivery locations, prices, certifications, awards, statistics, partnerships, or company history. Mark anything unconfirmed as **Pending Business Confirmation**.

## Development Workflow (when modifying the website)

1. Read the relevant project documentation.
2. Inspect the existing code.
3. Understand the existing architecture.
4. Identify the task and affected files.
5. Implement the change.
6. Test the change (desktop and mobile).
7. Review security implications.
8. Review accessibility basics.
9. Update documentation if necessary.
10. Update TASK_TRACKER.md.

## Pages to Build

- Home
- Products (catalogue, search, filters)
- Product Details
- About Us
- Who We Serve
- Distribution and Delivery
- Contact
- Admin Dashboard (product management)

## Root Rule

If a requirement is unclear, identify it rather than inventing business information. Ask.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
