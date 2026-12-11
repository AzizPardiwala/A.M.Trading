# A.M. Trading — Admin Dashboard

## 1. Purpose

Allow the business owner to manage all website content without editing code. All product, category, brand, and image data comes from D1 database and R2 storage.

## 2. Access & Authentication

- Separate route: `/admin/*`
- Server-side authentication only (see SECURITY.md).
- Role-based: Super Admin (full access), Editor (product/content management).
- Session management via secure httpOnly cookies.
- No public access to admin routes.

## 3. Features

### Products Management
- List products with pagination, search, filter by category/brand/active.
- Add product: name, brand, category, description, short description, packaging info, specifications, featured toggle, active toggle.
- Edit product: all fields + image management.
- Delete product: soft delete (active=0) or hard delete with confirmation.
- Bulk actions: toggle active, delete, change category/brand.
- Drag-to-reorder featured products for carousel.

### Images
- Upload multiple images per product (drag-drop, click).
- Server-side validation: JPEG/PNG/WebP only, max 5MB, magic bytes check.
- Reject SVG unless justified.
- Generate responsive variants on upload (thumbnail, medium, large) via Cloudflare Images or sharp.
- Set primary image, alt text, sort order.
- Delete images.

### Categories
- CRUD: name, slug, description, hero image, sort order, active toggle.
- Slug auto-generated from name, editable.

### Brands
- CRUD: name, slug, description, logo, sort order, active toggle.
- Slug auto-generated from name, editable.

### Featured Products
- Dedicated UI for managing carousel products.
- Drag-to-reorder.
- Select products to feature (max 10-15 for performance).
- Preview carousel behaviour.

### Distribution Areas
- CRUD: name, coordinates (GeoJSON), description, active toggle.
- Map-based coordinate picker (Leaflet) for ease.

### Admin Users (Super Admin only)
- Add/edit admin users.
- Role assignment.
- Password reset.

## 4. UI Requirements

- Clean, professional, consistent with design system.
- Responsive — admin may use on tablet.
- Accessible forms, clear validation.
- Loading states, optimistic updates where safe.
- Confirmation for destructive actions.

## 5. Technical

- Server Components where possible (Next.js App Router).
- Server Actions for mutations (Next.js built-in CSRF protection).
- All database writes server-side.
- Image upload via multipart → Worker → R2 → D1 record.
- No client-side database access.

## 6. Pending Business Information

- Admin user accounts — **Pending Business Confirmation**
- Role structure — **Pending Business Confirmation** (recommend Super Admin + Editor)
- Maximum featured products for carousel — **Pending Business Confirmation** (recommend 10)