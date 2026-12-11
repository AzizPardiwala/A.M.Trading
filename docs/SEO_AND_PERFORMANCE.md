# A.M. Trading — SEO & Performance Requirements

## 1. Performance Targets

| Metric | Target |
|--------|--------|
| Lighthouse Performance | ≥ 90 |
| LCP (4G) | < 2.5s |
| CLS | < 0.1 |
| FID / INP | < 200ms |
| TBT | < 200ms |
| Lighthouse Accessibility | ≥ 90 |
| Lighthouse Best Practices | ≥ 90 |
| Lighthouse SEO | ≥ 90 |

## 2. Performance Strategies

### Images
- All images in R2 with appropriate Cache-Control headers.
- Responsive image variants (thumbnail, medium, large) generated at upload.
- Next.js `Image` component for automatic optimization (if compatible with Workers).
- WebP/AVIF where supported; fallback to JPEG/PNG.
- Lazy loading: `loading="lazy"` for below-fold images. Hero images: `loading="eager"`.
- Explicit `width`/`height` to prevent layout shift.

### JavaScript
- Minimal client-side JS — prefer Server Components.
- Framer Motion only for purposeful animations.
- Code splitting via Next.js automatic routes.
- Avoid heavy libraries.

### CSS
- Tailwind CSS — purge unused in production.
- Critical CSS inlined where applicable.
- No heavy CSS frameworks.

### Caching
- Static assets: long-term caching (immutable).
- HTML: `Cache-Control: public, max-age=0, must-revalidate` or `stale-while-revalidate`.
- API responses: appropriate caching (short for product list, longer for static content).
- Cloudflare CDN caching at edge.

### Database
- Efficient queries with indexes (see DATABASE_SCHEMA.md).
- Avoid N+1 queries — use JOINs or batched fetches.
- Pagination with LIMIT/OFFSET.

## 3. Accessibility (WCAG 2.1 AA)

| Requirement | Implementation |
|-------------|----------------|
| Semantic HTML | `main`, `nav`, `header`, `footer`, `section`, `article`, `aside` |
| Keyboard navigation | All interactive elements reachable and operable |
| Focus states | Visible, high-contrast focus rings on all links, buttons, inputs |
| Colour contrast | 4.5:1 text, 3:1 large text, 3:1 UI components |
| Alt text | Descriptive alt on all images (required in admin) |
| Forms | `<label>` for every input, error messages linked via `aria-describedby` |
| ARIA | Only where native HTML insufficient |
| Reduced motion | Respect `prefers-reduced-motion` for all animations |
| Heading hierarchy | h1 → h2 → h3, no skipping |
| Touch targets | ≥ 44×44px on mobile |
| Screen readers | Tested with NVDA/VoiceOver |

## 4. SEO

### Technical
- Sitemap.xml generated at build (all products, pages, categories).
- Robots.txt allowing all.
- Canonical URLs on all pages.
- Noindex on admin routes.
- Structured data (JSON-LD):
  - Organization (A.M. Trading)
  - Product (for product detail pages)
  - BreadcrumbList
  - LocalBusiness (if address confirmed)

### Metadata
| Page | Title Pattern | Description |
|------|---------------|-------------|
| Home | "A.M. Trading — Wholesale Food Distribution" | Business summary, categories served |
| Products | "Products — A.M. Trading" | Catalogue overview |
| Product Detail | "[Product Name] — [Brand] — A.M. Trading" | Short description, category, packaging |
| About | "About A.M. Trading — Family-Owned Food Wholesaler" | Story summary |
| Who We Serve | "Who We Serve — A.M. Trading" | List of business types |
| Distribution | "Distribution & Delivery — A.M. Trading" | Coverage summary |
| Contact | "Contact A.M. Trading — Wholesale Enquiries" | Contact info summary |

### Open Graph / Social
- `og:title`, `og:description`, `og:image` (product image or hero), `og:type` (website/product).
- Twitter Card: `summary_large_image`.

### Local/Business SEO
- Google Business Profile linked (if confirmed).
- Address, phone, hours in schema and footer.
- Service areas listed.

### Image SEO
- Descriptive file names (slug-based).
- Alt text as product name + context.
- Structured data `image` field on Product schema.

## 5. Core Web Vitals Monitoring

- Real-user monitoring via Cloudflare Web Analytics or similar (free).
- Synthetic monitoring via Lighthouse CI in GitHub Actions.

## 6. Testing Checklist (Pre-Launch)

- [ ] Lighthouse ≥ 90 on all pages (mobile & desktop)
- [ ] axe-core accessibility audit passes
- [ ] Sitemap.xml valid and complete
- [ ] Robots.txt correct
- [ ] Structured data validates (Google Rich Results Test)
- [ ] Canonical URLs present
- [ ] No broken internal links
- [ ] 404 page returns 404 status
- [ ] HTTPS everywhere, HSTS enabled
- [ ] CSP headers present
- [ ] Cookie security flags correct