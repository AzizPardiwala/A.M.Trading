# A.M. Trading — Product Catalogue

## 1. Data Model

### Product

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | TEXT (UUID) | Yes | Primary key |
| name | TEXT | Yes | Display name |
| brand_id | TEXT | Yes | FK → brands.id |
| category_id | TEXT | Yes | FK → categories.id |
| description | TEXT | Yes | Rich text / markdown |
| short_description | TEXT | No | For cards / listings |
| packaging_info | TEXT | No | Size, weight, packaging type |
| specifications | TEXT | No | Additional specs (JSON or markdown) |
| featured | INTEGER (0/1) | Yes | Default 0 - for carousel / homepage |
| active | INTEGER (0/1) | Yes | Default 1 - visibility toggle |
| sort_order | INTEGER | No | Manual ordering within category |
| created_at | TEXT (ISO8601) | Yes | Auto |
| updated_at | TEXT (ISO8601) | Yes | Auto |

### Category

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | TEXT (UUID) | Yes | Primary key |
| name | TEXT | Yes | Display name |
| slug | TEXT | Yes | URL-friendly, unique |
| description | TEXT | No | For category pages |
| image_url | TEXT | No | R2 path for category hero |
| sort_order | INTEGER | No | Display order |
| active | INTEGER (0/1) | Yes | Default 1 |

### Brand

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | TEXT (UUID) | Yes | Primary key |
| name | TEXT | Yes | Display name |
| slug | TEXT | Yes | URL-friendly, unique |
| description | TEXT | No | |
| logo_url | TEXT | No | R2 path |
| active | INTEGER (0/1) | Yes | Default 1 |

### ProductImage

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | TEXT (UUID) | Yes | Primary key |
| product_id | TEXT | Yes | FK → products.id |
| r2_key | TEXT | Yes | Object key in R2 bucket |
| alt_text | TEXT | Yes | Accessibility |
| is_primary | INTEGER (0/1) | Yes | Default 0 |
| sort_order | INTEGER | No | |

### DistributionArea

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | TEXT (UUID) | Yes | Primary key |
| name | TEXT | Yes | Area name |
| coordinates | TEXT | No | GeoJSON polygon/point |
| description | TEXT | No | |
| active | INTEGER (0/1) | Yes | Default 1 |

---

## 2. Catalogue Behaviour

### Public-Facing

- **Product listing:** `/products` — paginated, filterable, searchable.
- **Filters:**
  - Category (multi-select)
  - Brand (multi-select)
  - Featured only (toggle)
- **Search:** Full-text on name, description, brand, category.
- **Sort:** Name A-Z, Name Z-A, Newest, Featured first.
- **No pricing displayed** — wholesale pricing is negotiated per customer.
- **Product card:** Image, name, brand, category, short description, WhatsApp enquiry button.
- **Product detail page:** Full description, all images, specifications, packaging info, related products (same category/brand), WhatsApp enquiry, add to bulk list.

### Admin-Facing

- Full CRUD on products, categories, brands, images.
- Bulk upload via CSV (future).
- Image upload to R2 with validation.
- Featured product management (drag-to-reorder carousel).
- Active/inactive toggle for soft delete.

---

## 3. Database Queries (D1 / SQLite)

### Product List with Filters

```sql
SELECT p.*, b.name as brand_name, c.name as category_name
FROM products p
JOIN brands b ON p.brand_id = b.id
JOIN categories c ON p.category_id = c.id
WHERE p.active = 1
  AND b.active = 1
  AND c.active = 1
  AND (:category_id IS NULL OR p.category_id = :category_id)
  AND (:brand_id IS NULL OR p.brand_id = :brand_id)
  AND (:search IS NULL OR p.name LIKE '%' || :search || '%' OR p.description LIKE '%' || :search || '%')
ORDER BY p.featured DESC, p.sort_order ASC, p.created_at DESC
LIMIT :limit OFFSET :offset
```

### Product Detail with Images

```sql
SELECT p.*, b.name as brand_name, c.name as category_name,
       GROUP_CONCAT(i.r2_key) as image_keys,
       GROUP_CONCAT(i.alt_text) as image_alts,
       GROUP_CONCAT(i.is_primary) as image_primary,
       GROUP_CONCAT(i.sort_order) as image_order
FROM products p
JOIN brands b ON p.brand_id = b.id
JOIN categories c ON p.category_id = c.id
LEFT JOIN product_images i ON p.id = i.product_id
WHERE p.id = :id AND p.active = 1
GROUP BY p.id
```

### Related Products

```sql
SELECT p.id, p.name, p.short_description, b.name as brand_name,
       i.r2_key as primary_image, i.alt_text
FROM products p
JOIN brands b ON p.brand_id = b.id
JOIN product_images i ON p.id = i.product_id AND i.is_primary = 1
WHERE p.category_id = :category_id
  AND p.id != :current_id
  AND p.active = 1
  AND b.active = 1
ORDER BY p.featured DESC, p.sort_order ASC
LIMIT 4
```

---

## 4. Image Handling

- **Upload:** Admin uploads via multipart form → Worker processes → stores in R2 → records in D1.
- **Validation:** Server-side MIME type check (image/jpeg, image/png, image/webp), size limit (max 5MB), dimensions check.
- **Reject SVG** unless justified in DECISIONS.md.
- **Processing:** Generate responsive variants (thumbnail, medium, large) via Cloudflare Images or client-side transform on upload.
- **Delivery:** R2 custom domain or signed URLs with appropriate Cache-Control.
- **Alt text:** Required on upload — accessibility.

---

## 5. Scalability Notes

- D1 is SQLite — handles 500+ products easily.
- Indexes on: `products(category_id, active)`, `products(brand_id, active)`, `products(featured, active)`, `products(name)`.
- Pagination via LIMIT/OFFSET (cursor-based if needed later).
- R2 handles image storage at scale.

---

## 6. Pending Business Information

- Actual product data — **Pending Business Confirmation**
- Category hierarchy (flat vs nested) — **Pending Business Confirmation**
- Brand list — **Pending Business Confirmation**
- Packaging size conventions — **Pending Business Confirmation**