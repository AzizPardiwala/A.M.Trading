# A.M. Trading — Design System

## 1. Brand Palette

| Colour | Hex | Usage |
|--------|-----|-------|
| **Forest Green** | `#14251D` | Primary dark backgrounds, brand elements, emphasis. Use on selected sections — not everywhere. |
| **Warm Ivory** | `#F4F0E6` | Primary light section background. The visual foundation for most light sections. |
| **Muted Gold** | `#D5A45C` | Accent colour — subtle, sparing. Buttons, small highlights, decorative lines. Never dominant. |
| **White** | `#FFFFFF` | Contrast, clarity, product presentation backgrounds. |

**Rule:** Use these colours intelligently. Forest green for selected backgrounds and emphasis. Warm ivory as the base for light sections. Muted gold as a whisper, not a shout. White for clarity.

---

## 2. Typography

- **Display / Hero:** High-quality serif or sans-serif display font — large, confident, elegant.
- **Body:** Clean sans-serif — highly readable, modern.
- **Hierarchy:** Clear scale between heading levels. No artificially oversized text.
- **Responsive type:** Fluid scaling via CSS clamp() or similar. Mobile-first.

Font pairing to be confirmed during Phase 2 (Design System).

---

## 3. Spacing & Layout

- **Generous white space** — space is a design element, not empty space.
- **Consistent spacing scale** — defined in Phase 2, applied via Tailwind spacing scale.
- **Max content width** — readable measure, not full-width walls of text.
- **Grid:** Responsive grid for product catalogues. Mobile: single column. Tablet: 2 columns. Desktop: 3–4 columns.

---

## 4. Design Principles

### Do
- Premium, modern, minimal, elegant, professional, food-focused.
- Clean layouts with strong visual hierarchy.
- High-quality food photography.
- Thoughtful spacing and transitions.
- Tasteful, purposeful animations (Framer Motion, reduced-motion aware).
- Clear, accessible navigation.

### Avoid
- Generic template designs.
- Excessive rounded cards everywhere.
- Excessive gradients.
- Unnecessary animations.
- Too many colours beyond the palette.
- Crowded layouts.
- Overuse of shadows.
- Excessive glassmorphism.
- Artificially oversized text.
- Generic AI-generated website aesthetics.
- Mobile layouts that simply shrink the desktop layout.

---

## 5. Signature Product Carousel

One of the signature design elements: a visually distinctive semicircular / circular product carousel.

### Concept
- Products arranged in a curved or semicircular layout.
- Featured product positioned prominently (center/front).
- Other products arranged around the featured product.
- Browse via arrows, swipe gestures, and interactive controls.
- Category navigation integrated where appropriate.
- Smooth, premium transitions.
- Visually distinctive — not a generic slider.

### Desktop Behaviour
- Multiple products in semicircular or curved arrangement.
- Active product receives visual prominence (scale, shadow, z-index).
- Smooth transitions between products.
- Category navigation and controls visible.
- Avoid visual clutter.

### Mobile Behaviour
- Do NOT force the desktop semicircular layout onto mobile.
- Adaptive layout: prominent product + partial neighbouring products peeking.
- Touch/swipe navigation.
- Clear controls and indicators.
- Product information remains readable.
- Avoid performance-heavy animations.

### Critical Requirement
**The carousel must not be the only way to browse products.** A conventional product grid with category filters, search, and straightforward navigation must also exist for usability and accessibility.

---

## 6. Component Standards

- **Buttons:** Clear hierarchy (primary / secondary / ghost). Muted gold accent for primary CTAs sparingly.
- **Cards:** Used judiciously — not excessive rounded cards everywhere. Product cards need clean image presentation, readable info, enquiry action.
- **Forms:** Accessible, clear labels, visible focus states, error messaging.
- **Navigation:** Sticky header, responsive mobile menu, clear hierarchy.
- **Footer:** Comprehensive — contact info, quick links, categories, social.

All components must be:
- Keyboard navigable.
- Screen-reader friendly.
- Reduced-motion aware.
- Responsive across breakpoints.

---

## 7. Responsive Breakpoints

| Breakpoint | Range | Target |
|------------|-------|--------|
| Mobile | ≤ 640px | Single column, touch-first, stacked |
| Tablet | 641px – 1024px | 2 columns, adapted carousel |
| Desktop | > 1024px | Multi-column, full semicircular carousel |

Mobile-first design. Desktop must be intentional — not a shrunken mobile or a stretched desktop.

---

## 8. Imagery Standards

- High-quality food photography — clean, professional, appetizing.
- Product photography: clean backgrounds, consistent lighting, multiple angles where available.
- Lifestyle / business imagery for About, Who We Serve, Distribution sections.
- All images: descriptive alt text, responsive sizes, lazy loading (except hero).
- Optimise for web (WebP/AVIF where supported, appropriate dimensions).

---

## 9. Animation Guidelines

- Framer Motion for suitable animations.
- Tasteful, purposeful — not decorative noise.
- Respect `prefers-reduced-motion`.
- Performance-conscious — no heavy animations on mobile.
- Smooth page transitions where appropriate.

---

## 10. Accessibility in Design

- Colour contrast meets WCAG AA (4.5:1 for text, 3:1 for large text).
- Visible focus states on all interactive elements.
- Touch targets ≥ 44px on mobile.
- Forms with labels, not placeholder-only.
- Alt text on all images.
- Semantic HTML structure.