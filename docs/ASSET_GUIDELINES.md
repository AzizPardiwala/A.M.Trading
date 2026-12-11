# A.M. Trading — Visual Asset Guidelines

This document defines the standards for all visual assets: SVGs, icons, illustrations, graphics, photography, and brand assets. It works together with DESIGN_SYSTEM.md, SECURITY.md, and TECH_STACK.md.

---

## 1. SVG Strategy

### Appropriate Use Cases
- Brand logos (logo, symbol, wordmark, variations).
- UI icons (navigation, actions, feedback).
- Decorative illustrations (empty states, loading, onboarding).
- Section dividers / decorative lines.
- Subtle background patterns.
- Custom visual accents (badges, callouts).
- Map-related visual elements.
- Category illustrations (if consistent and purposeful).
- Empty states.
- Loading illustrations.
- Custom diagrams.

### Principles
- Clean, scalable, lightweight, professionally designed.
- Consistent with A.M. Trading visual identity.
- No SVGs merely for decoration.
- Every SVG must have a clear purpose.

---

## 2. Premium Icon System

### Library Choice
- **Lucide** for standard UI icons (search, phone, email, location, menu, close, arrows, filters, WhatsApp, delivery).
- **Custom SVGs** for brand-specific requirements (category icons, brand marks, unique visual elements).
- Do not mix multiple unrelated icon styles.

### Consistency Rules
| Property | Standard |
|----------|----------|
| Stroke width | 2px (or consistent optical weight) |
| Dimensions | 24×24px base; scale proportionally |
| Alignment | Centered in viewBox |
| Optical balance | Visually aligned, not just mathematically |
| Colour | `currentColor` for UI icons; brand colours for decorative |
| Visual weight | Consistent across set |
| Spacing | 8px padding in touch targets |
| Hover behaviour | Colour transition (Muted Gold) |
| Focus behaviour | Visible focus ring |

### Required Icons
Navigation, search, phone, WhatsApp, email, location, delivery, product categories, business enquiries, filtering, menu, close, arrows (carousel), form feedback, admin actions.

### Accessibility
- No icon-only controls without `aria-label` or visible label.
- Decorative icons: `aria-hidden="true"` + focusable parent.
- Emoji never used as UI icons.

---

## 3. Custom SVG Design

### Do
- Minimal shapes, clean geometry.
- Consistent stroke weights.
- Professional composition.
- Simple paths.
- Lightweight (target < 5KB per icon).
- Scalable dimensions.
- Responsive rendering.
- Appropriate colour usage (brand palette).

### Avoid
- Excessively complex SVGs.
- Unnecessary filters/gradients.
- Embedded raster images.
- Bloated code (remove editor metadata, comments).
- Random decorative illustrations.
- Inconsistent artistic styles.

### Creation Workflow
1. Design in vector tool (Figma, Illustrator).
2. Export clean SVG.
3. Optimize with SVGO.
4. Inspect source for scripts, events, external refs.
5. Add to project asset structure.

---

## 4. SVG Security

### Threats
- Scripts in SVG (`<script>`).
- Event handlers (`onload`, `onclick`).
- External references (`<image xlink:href="...">`).
- Embedded HTML via `<foreignObject>`.
- Malicious path data.

### Rules
- **Never** render untrusted/user-uploaded SVGs directly.
- Public uploads: JPEG, PNG, WebP only (validated, processed).
- Reject SVG uploads unless approved in DECISIONS.md.
- Project SVGs: inspect source, remove metadata, avoid scripts/events/external refs.
- CSP: restrict SVG sources if inline.
- Inline SVG only for trusted, reviewed assets.

---

## 5. Asset Sources and Licensing

### Sources
- Original SVGs created for project (preferred).
- Open-source icon libraries with permissive licences (Lucide: ISC).
- Licensed stock photography (if used).
- Genuine business/product photography (owner-provided).
- Licensed fonts (next/font or self-hosted).
- Verified public domain.

### Prohibited
- Copying protected artwork/assets without permission.
- Random assets from search results.

### Documentation
Record significant external assets and licences in this file.

---

## 6. Brand Visual Elements

### Required Brand Assets
| Asset | Status |
|-------|--------|
| Logo (full) | **Pending Business Confirmation** |
| Logo symbol | **Pending Business Confirmation** |
| Wordmark | **Pending Business Confirmation** |
| Logo variations (light, dark, mono) | **Pending Business Confirmation** |
| Favicon (16, 32, 48, 180, 192, 512) | Derived from logo |
| Browser icons (apple-touch-icon, manifest) | Derived from logo |
| Decorative brand pattern (subtle) | Future |
| Section dividers (brand-consistent) | Future |
| Category illustrations | Future |
| Social sharing image (1200×630) | Future |
| Loading/empty-state visuals | Future |

### If No Logo Available
- Use clearly identified **temporary placeholder**.
- Do not invent final logo.
- Mark: `Temporary Logo — Pending Business Confirmation`.

---

## 7. Asset Organisation

```
public/
  assets/
    brand/
      logo.svg
      logo-dark.svg
      logo-light.svg
      favicon.ico
      apple-touch-icon.png
      social-share.jpg
    icons/
      ui/
        search.svg
        phone.svg
        whatsapp.svg
        email.svg
        location.svg
        delivery.svg
        menu.svg
        close.svg
        arrow-left.svg
        arrow-right.svg
        chevron-down.svg
        filter.svg
        check.svg
        close-circle.svg
      category/
        syrups.svg
        cream.svg
        cheese.svg
        sauces.svg
        frozen.svg
        ghee.svg
        fondant.svg
    illustrations/
      empty-state-products.svg
      empty-state-search.svg
      loading.svg
      error.svg
    patterns/
      subtle-grid.svg
    products/
      (product images managed via R2 — not in repo)
    placeholders/
      product-placeholder.svg
      category-placeholder.svg
      hero-placeholder.svg
```

### Naming Convention
- `kebab-case` only.
- Descriptive: `whatsapp-icon.svg`, not `icon1.svg`.
- Variants: `logo.svg`, `logo-dark.svg`, `logo-mono.svg`.

---

## 8. Asset Performance

### Images
- Product photos: R2 with responsive variants (thumb, medium, large).
- WebP/AVIF where supported; fallback JPEG/PNG.
- Lazy load below-fold; eager for hero.
- Explicit `width`/`height` to prevent CLS.
- Target: hero < 100KB; product cards < 50KB.

### SVGs
- Optimize with SVGO (remove metadata, minify paths).
- Target: UI icons < 1KB; illustrations < 10KB.
- Inline critical UI icons; external for illustrations.
- No lazy-loading for critical inline icons.

### Animation
- Prefer CSS/transform/opacity.
- Avoid SMIL in SVG.
- Respect `prefers-reduced-motion`.

---

## 9. Motion and SVG Animation

### Appropriate Uses
- Subtle line drawing (brand logo entrance).
- Decorative background movement (very subtle).
- Simple hover interactions (icon rotation, scale).
- Lightweight loading illustrations.
- Subtle decorative transitions.

### Avoid
- Animating every SVG.
- Excessive looping.
- Distracting motion.
- Heavy SVG animations (complex paths, filters).
- Animations ignoring reduced-motion.

---

## 10. Product Image Requirements

| Requirement | Standard |
|-------------|----------|
| Format | JPEG, PNG, WebP (no SVG) |
| Aspect ratio | 1:1 (square) or 4:3 (consistent per category) |
| Resolution | Min 1200px on longest side |
| Background | Clean, consistent (white/light neutral) |
| Lighting | Consistent across products |
| Cropping | Product centered, appropriate padding |
| Quality | Sharp, professional, no compression artifacts |
| Alt text | Required (product name + context) |
| Variants | Generated at upload: thumb (200px), medium (600px), large (1200px) |

### Placeholder Policy
- Use clearly marked placeholder images during development.
- Filename: `product-placeholder.svg` or similar.
- Never present placeholders as real products.

---

## 11. Photography Standards

- Professional, appetizing, food-focused.
- Consistent lighting, background, style.
- Genuine A.M. Trading product photography preferred.
- Stock photography only if licensed and approved.
- Category/hero imagery: lifestyle or clean product compositions.
- Avoid generic "stock photo" aesthetic.

---

## 12. Illustration Standards

- Minimal, clean, brand-consistent.
- Used sparingly: empty states, loading, onboarding.
- Not decorative filler.
- Consistent style across all illustrations.

---

## 13. Decorative Visual Elements

- Section dividers: subtle, brand-consistent.
- Background patterns: very subtle, low contrast, not distracting.
- Accent lines: Muted Gold, thin, purposeful.
- Avoid excessive decoration.

---

## 14. Image Aspect Ratios

| Context | Ratio |
|---------|-------|
| Product card | 1:1 |
| Product detail (main) | 1:1 or 4:3 |
| Category card | 4:3 |
| Hero banner | 16:9 (desktop), 4:3 (mobile) |
| Social share | 1.91:1 (1200×630) |
| Logo | As designed |

---

## 15. Asset Accessibility

- All images: descriptive `alt` text (required in admin).
- Icons with meaning: `aria-label` or visible text.
- Decorative images: `alt=""` + `role="presentation"`.
- SVGs: `role="img"` + `aria-labelledby`/`aria-label` where needed.
- Colour not sole information carrier.
- Contrast for text in images.

---

## 16. Asset Security Review Checklist

Before adding any asset:

- [ ] Source verified (original, licensed, owner-provided).
- [ ] SVG inspected (no scripts, events, external refs).
- [ ] Optimized (SVGO / image compression).
- [ ] Named correctly.
- [ ] Placed in correct folder.
- [ ] Licensing documented if external.
- [ ] Accessibility attributes prepared.
- [ ] Responsive variants generated (images).
- [ ] No layout shift risk (dimensions set).

---

## 17. Animation Considerations

- Duration: 150-300ms for UI; up to 800ms for entrance.
- Easing: `ease-out` / `cubic-bezier(0.4, 0, 0.2, 1)` for entrances; `ease-in-out` for transitions.
- Reduced motion: disable non-essential motion; keep instant state changes.
- Performance: GPU-accelerated properties only (transform, opacity).

---

## 18. Responsive Asset Behaviour

- Mobile: smaller variants, appropriate touch targets.
- Tablet: intermediate sizing.
- Desktop: full resolution.
- Art direction: hero images may crop differently per breakpoint.

---

## 19. Placeholder Asset Standards

- Clearly identifiable as placeholders.
- Consistent style (subtle, branded).
- Replaced before launch.
- Never committed as final.

---

## 20. Asset Review Checklist (Before Merge)

- [ ] Visual quality meets premium standard.
- [ ] Brand consistency verified.
- [ ] Licensing confirmed.
- [ ] Accessibility attributes added.
- [ ] Performance optimized.
- [ ] Responsive behaviour tested.
- [ ] Security reviewed (SVG).
- [ ] Naming convention followed.
- [ ] Folder structure respected.
- [ ] Actually improves design/usability/brand (not just filling space).

---

## 21. Integration with Other Docs

- **DESIGN_SYSTEM.md** → Colour, typography, spacing, component specs.
- **SECURITY.md** → SVG security, upload validation, CSP.
- **TECH_STACK.md** → Tooling (SVGO, image optimization, R2).
- **CONTENT_GUIDELINES.md** → Alt text tone, placeholder language.