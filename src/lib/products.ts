import { Category } from "./categories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand_id: string;
  category_id: string;
  description: string;
  short_description?: string;
  packaging_info?: string;
  specifications?: string;
  featured: boolean;
  active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  // Joined fields
  brand_name?: string;
  category_name?: string;
  brand_slug?: string;
  category_slug?: string;
  primary_image?: string;
  image_alt?: string;
  featured_order?: number;
}

export interface ProductImage {
  id: string;
  product_id: string;
  r2_key: string;
  alt_text: string;
  is_primary: boolean;
  sort_order: number;
  width?: number;
  height?: number;
  created_at: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo_url?: string;
  active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProductFiltersState {
  search: string;
  categories: string[];
  brands: string[];
  featuredOnly: boolean;
  sortBy: "featured" | "name-asc" | "name-desc" | "newest";
}

export const defaultProductFilters: ProductFiltersState = {
  search: "",
  categories: [],
  brands: [],
  featuredOnly: false,
  sortBy: "featured",
};

export const sortOptions = [
  { value: "featured", label: "Featured First" },
  { value: "name-asc", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
  { value: "newest", label: "Newest First" },
] as const;

// Placeholder product data for development
// These are clearly marked as development placeholders
export const placeholderProducts: Product[] = [
  {
    id: "prod-1",
    slug: "premium-strawberry-syrup",
    name: "Premium Strawberry Syrup",
    brand_id: "brand-1",
    category_id: "syrups",
    description: "Premium quality strawberry syrup made from real fruit concentrate. Perfect for beverages, desserts, and culinary applications. Made with natural ingredients and no artificial colours.",
    short_description: "Premium strawberry syrup made from real fruit concentrate.",
    packaging_info: "700ml glass bottle",
    specifications: "Concentration: 1:7 dilution ratio. Shelf life: 12 months unopened. Store in cool, dry place.",
    featured: true,
    active: true,
    sort_order: 1,
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-15T10:00:00Z",
    brand_name: "Monin",
    category_name: "Syrups & Crushes",
    brand_slug: "monin",
    category_slug: "syrups",
    primary_image: "/placeholder-product.svg",
    image_alt: "Premium Strawberry Syrup bottle",
    featured_order: 1,
  },
  {
    id: "prod-2",
    slug: "double-cream-35",
    name: "Double Cream 35%",
    brand_id: "brand-2",
    category_id: "cream",
    description: "Rich double cream with 35% fat content. Ideal for whipping, cooking, and baking. Produced from fresh British dairy.",
    short_description: "Rich double cream with 35% fat content, ideal for whipping and cooking.",
    packaging_info: "1L carton",
    specifications: "Fat content: 35%. Pasteurised. Keep refrigerated at 2-5°C. Use within 3 days of opening.",
    featured: true,
    active: true,
    sort_order: 1,
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-15T10:00:00Z",
    brand_name: "Elle & Vire",
    category_name: "Cream & Dairy",
    brand_slug: "elle-vire",
    category_slug: "cream",
    primary_image: "/placeholder-product.svg",
    image_alt: "Double Cream 35% carton",
    featured_order: 2,
  },
  {
    id: "prod-3",
    slug: "aged-cheddar-block",
    name: "Aged Cheddar Block",
    brand_id: "brand-3",
    category_id: "cheese",
    description: "Mature cheddar cheese aged for 18 months. Rich, complex flavour with crystalline texture. Perfect for cheeseboards, cooking, and sandwiches.",
    short_description: "Mature cheddar aged 18 months with rich, complex flavour.",
    packaging_info: "2.5kg block",
    specifications: "Aged 18 months. Pasteurised cow's milk. Salt, rennet, starter culture. Store at 2-8°C.",
    featured: true,
    active: true,
    sort_order: 1,
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-15T10:00:00Z",
    brand_name: "Wyke Farms",
    category_name: "Cheese",
    brand_slug: "wyke-farms",
    category_slug: "cheese",
    primary_image: "/placeholder-product.svg",
    image_alt: "Aged Cheddar block",
    featured_order: 3,
  },
  {
    id: "prod-4",
    slug: "tomato-basil-sauce",
    name: "Tomato & Basil Sauce",
    brand_id: "brand-4",
    category_id: "sauces",
    description: "Authentic Italian tomato and basil sauce made from ripe Italian tomatoes. Slow-cooked for rich flavour. Ready to use.",
    short_description: "Authentic Italian tomato and basil sauce, ready to use.",
    packaging_info: "400g jar",
    specifications: "Ingredients: Tomatoes (92%), basil (2%), onion, garlic, olive oil, salt, pepper. No artificial preservatives.",
    featured: false,
    active: true,
    sort_order: 1,
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-15T10:00:00Z",
    brand_name: "Mutti",
    category_name: "Sauces",
    brand_slug: "mutti",
    category_slug: "sauces",
    primary_image: "/placeholder-product.svg",
    image_alt: "Tomato & Basil Sauce jar",
  },
  {
    id: "prod-5",
    slug: "frozen-mixed-berries-1kg",
    name: "Frozen Mixed Berries 1kg",
    brand_id: "brand-5",
    category_id: "frozen",
    description: "Premium mixed berries (strawberries, raspberries, blueberries, blackberries) individually quick frozen to lock in freshness.",
    short_description: "Premium mixed berries, individually quick frozen.",
    packaging_info: "1kg bag",
    specifications: "Ingredients: Strawberries (30%), raspberries (25%), blueberries (25%), blackberries (20%). IQF frozen. Store at -18°C.",
    featured: false,
    active: true,
    sort_order: 1,
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-15T10:00:00Z",
    brand_name: "Horizon",
    category_name: "Frozen Foods",
    brand_slug: "horizon",
    category_slug: "frozen",
    primary_image: "/placeholder-product.svg",
    image_alt: "Frozen mixed berries bag",
  },
  {
    id: "prod-6",
    slug: "pure-ghee-500g",
    name: "Pure Ghee 500g",
    brand_id: "brand-6",
    category_id: "ghee",
    description: "Traditional pure ghee made from pure butter. Rich, nutty aroma with high smoke point. Ideal for cooking, baking, and traditional recipes.",
    short_description: "Pure traditional ghee, 500g tin.",
    packaging_info: "500g tin",
    specifications: "100% pure butterfat. No additives. High smoke point (250°C). Store at room temperature.",
    featured: true,
    active: true,
    sort_order: 1,
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-15T10:00:00Z",
    brand_name: "Amul",
    category_name: "Ghee & Dairy Fats",
    brand_slug: "amul",
    category_slug: "ghee",
    primary_image: "/placeholder-product.svg",
    image_alt: "Pure Ghee tin",
    featured_order: 4,
  },
  {
    id: "prod-7",
    slug: "white-fondant-1kg",
    name: "White Fondant 1kg",
    brand_id: "brand-7",
    category_id: "fondant",
    description: "Professional grade white fondant icing. Smooth, pliable texture ideal for cake covering and decorations.",
    short_description: "Professional white fondant for cake decorating.",
    packaging_info: "1kg pack",
    specifications: "Ingredients: Sugar, glucose syrup, water, vegetable fat, emulsifier (E471). Keep sealed in cool, dry place.",
    featured: false,
    active: true,
    sort_order: 1,
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-15T10:00:00Z",
    brand_name: "Renshaw",
    category_name: "Fondant & Bakery",
    brand_slug: "renshaw",
    category_slug: "fondant",
    primary_image: "/placeholder-product.svg",
    image_alt: "White Fondant block",
  },
  {
    id: "prod-8",
    slug: "vanilla-bean-syrup",
    name: "Vanilla Bean Syrup",
    brand_id: "brand-1",
    category_id: "syrups",
    description: "Premium vanilla bean syrup with real vanilla seeds. Perfect for coffee, cocktails, and desserts.",
    short_description: "Premium vanilla bean syrup with real vanilla seeds.",
    packaging_info: "700ml glass bottle",
    specifications: "Natural vanilla extract with vanilla seeds. Dilution ratio 1:7. No artificial flavours.",
    featured: false,
    active: true,
    sort_order: 2,
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-15T10:00:00Z",
    brand_name: "Monin",
    category_name: "Syrups & Crushes",
    brand_slug: "monin",
    category_slug: "syrups",
    primary_image: "/placeholder-product.svg",
    image_alt: "Vanilla Bean Syrup bottle",
  },
];

// Placeholder brands for development
export const placeholderBrands: { id: string; name: string; slug: string }[] = [
  { id: "brand-1", name: "Monin", slug: "monin" },
  { id: "brand-2", name: "Elle & Vire", slug: "elle-vire" },
  { id: "brand-3", name: "Wyke Farms", slug: "wyke-farms" },
  { id: "brand-4", name: "Mutti", slug: "mutti" },
  { id: "brand-5", name: "Horizon", slug: "horizon" },
  { id: "brand-6", name: "Amul", slug: "amul" },
  { id: "brand-7", name: "Renshaw", slug: "renshaw" },
];

// Helper functions for placeholder data
export function getProductsByCategory(categorySlug: string) {
  return placeholderProducts.filter((p) => p.category_slug === categorySlug && p.active);
}

export function getProductById(idOrSlug: string) {
  return placeholderProducts.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
}

export function getFeaturedProducts() {
  return placeholderProducts.filter((p) => p.featured && p.active).sort((a, b) => (a.featured_order || 99) - (b.featured_order || 99));
}

export function getAllProducts() {
  return placeholderProducts.filter((p) => p.active);
}

export function searchProducts(query: string) {
  const lowerQuery = query.toLowerCase();
  return placeholderProducts.filter(
    (p) =>
      p.active &&
      (p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.brand_name?.toLowerCase().includes(lowerQuery) ||
        p.category_name?.toLowerCase().includes(lowerQuery))
  );
}

export function filterProducts(
  products: Product[],
  filters: {
    search?: string;
    categories?: string[];
    brands?: string[];
    featuredOnly?: boolean;
    sortBy?: "featured" | "name-asc" | "name-desc" | "newest";
  }
) {
  let result = products;

  if (filters.search) {
    result = searchProducts(filters.search);
  }

  if (filters.categories?.length) {
    result = result.filter((p) => p.category_slug && filters.categories!.includes(p.category_slug));
  }

  if (filters.brands?.length) {
    result = result.filter((p) => p.brand_slug && filters.brands!.includes(p.brand_slug));
  }

  if (filters.featuredOnly) {
    result = result.filter((p) => p.featured);
  }

  // Sort
  switch (filters.sortBy) {
    case "name-asc":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      result.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "newest":
      result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      break;
    case "featured":
    default:
      result.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.sort_order - b.sort_order;
      });
  }

  return result;
}