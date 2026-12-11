# A.M. Trading Website

A professional, premium, responsive wholesale food distribution website for **A.M. Trading**, a family-owned food products wholesaler supplying bakeries, cafes, restaurants, hotels, catering businesses, and food retailers.

This repository contains the complete source for the public website, admin dashboard, and all project documentation. It is not a traditional ecommerce platform — there is no checkout or online payment. The site showcases products, builds trust, and generates wholesale enquiries via WhatsApp and contact forms.

## What this site does

- Showcases A.M. Trading's product portfolio (syrups, cream, cheese, sauces, frozen foods, ghee, fondant, bakery ingredients, and more).
- Establishes credibility and trust as a professional food distributor.
- Generates wholesale enquiries through product-level WhatsApp links, bulk enquiry lists, and contact forms.
- Provides an admin dashboard for the business owner to manage products, categories, brands, images, and distribution areas without editing code.

## Tech stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion
- **Hosting:** Cloudflare Workers (via OpenNext adapter)
- **Database:** Cloudflare D1 (SQLite)
- **Image storage:** Cloudflare R2
- **Maps:** Leaflet + OpenStreetMap
- **DNS / Security:** Cloudflare
- **Version control:** Git + GitHub

## Project documentation

All project documentation lives in [`docs/`](docs/). Read these files before making changes:

| File | Purpose |
|------|---------|
| [AGENTS.md](AGENTS.md) | Instructions for AI coding agents and contributors |
| [docs/PROJECT_VISION.md](docs/PROJECT_VISION.md) | Business context, vision, goals |
| [docs/BUSINESS_REQUIREMENTS.md](docs/BUSINESS_REQUIREMENTS.md) | Functional and non-functional requirements |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Brand palette, typography, spacing, components, signature carousel |
| [docs/WEBSITE_STRUCTURE.md](docs/WEBSITE_STRUCTURE.md) | Page-by-page structure and content |
| [docs/FEATURES.md](docs/FEATURES.md) | Feature specifications (enquiries, bulk list, contact form) |
| [docs/PRODUCT_CATALOGUE.md](docs/PRODUCT_CATALOGUE.md) | Product data model and catalogue behaviour |
| [docs/TECH_STACK.md](docs/TECH_STACK.md) | Technology decisions and constraints |
| [docs/SECURITY.md](docs/SECURITY.md) | Security architecture and requirements |
| [docs/DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md) | D1 schema, relationships, indexes |
| [docs/ADMIN_DASHBOARD.md](docs/ADMIN_DASHBOARD.md) | Admin dashboard specification |
| [docs/SEO_AND_PERFORMANCE.md](docs/SEO_AND_PERFORMANCE.md) | SEO, performance, accessibility requirements |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Deployment and hosting procedures |
| [docs/DEVELOPMENT_ROADMAP.md](docs/DEVELOPMENT_ROADMAP.md) | Phased development plan |
| [docs/TASK_TRACKER.md](docs/TASK_TRACKER.md) | Source of truth for development progress |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Record of technical and design decisions |
| [docs/TESTING.md](docs/TESTING.md) | Testing strategy and checklists |
| [docs/CONTENT_GUIDELINES.md](docs/CONTENT_GUIDELINES.md) | Brand voice and content standards |

## Status

Documentation phase. No application code has been written yet. See [docs/TASK_TRACKER.md](docs/TASK_TRACKER.md) for current progress.