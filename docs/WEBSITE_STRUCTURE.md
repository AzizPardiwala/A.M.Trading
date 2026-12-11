# A.M. Trading — Website Structure

## Pages

### Home Page
- Header and navigation
- Brand identity / hero
- Hero image or video
- Main CTA (e.g., "Enquire About Wholesale" → WhatsApp / contact)
- Product category showcase
- Signature product carousel
- Featured products
- Who We Serve section
- About A.M. Trading introduction
- Distribution network section
- Contact / enquiry CTA
- Footer

### Products Page
- Product catalogue
- Search
- Category filters
- Brand filters (where applicable)
- Product cards
- Responsive layout
- Product enquiry actions (WhatsApp)
- Bulk enquiry functionality
- No default public pricing

### Product Details Page
- Product name
- Brand
- Product images
- Product description
- Category
- Packaging / size information (where applicable)
- Additional specifications (when available)
- Enquiry button
- WhatsApp enquiry action
- Related products

### About Us Page
- Business story
- Family-business background
- Our approach to quality
- Reliability and customer relationships
- Our role as a food product distributor
- Business values
- **Do not invent** company history, certifications, awards, claims, statistics, partnerships.

### Who We Serve Page (or Section)
- Bakeries
- Cafes
- Restaurants
- Hotels
- Catering businesses
- Other food businesses
- Relevant imagery and clear explanations.

### Distribution and Delivery Page
- Distribution coverage
- Confirmed delivery areas
- Interactive map (Leaflet + OpenStreetMap)
- Business contact for delivery enquiries
- **Do not invent delivery locations.**

### Contact Page
- Business phone number
- WhatsApp
- Email
- Business address
- Google Maps integration / link
- Contact / enquiry form
- Business hours (if confirmed)
- Directions

---

## Sitemap (Proposed)

1. `/` — Home
2. `/products` — Catalogue
3. `/products/[slug]` — Product details
4. `/about` — About Us
5. `/who-we-serve` — Who We Serve
6. `/distribution` — Distribution & Delivery
7. `/contact` — Contact
8. `/admin` — Admin Dashboard (protected)

## Admin Routes (Protected)

- `/admin/login`
- `/admin/products` — List
- `/admin/products/new`
- `/admin/products/[id]` — Edit
- `/admin/products/[id]/edit`
- `/admin/categories`
- `/admin/brands`
- `/admin/featured` — Featured products management
- `/admin/distribution` — Delivery areas

---

## Pending Business Information

Unconfirmed items requiring **Pending Business Confirmation**:

- Business address
- Phone number(s)
- Email address(es)
- Business hours
- Delivery locations / coverage
- Actual product data / catalogue

---

## Design Note

The site should not feel like a template. Every page must have bespoke treatment consistent with the design system. The signature carousel is distinctive, but a conventional product grid must also be available on the Products page. Mobile must not be a shrunken desktop.