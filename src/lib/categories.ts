export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  slug: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
}

export const categories: Category[] = [
  {
    id: "syrups",
    name: "Syrups & Crushes",
    description: "Premium fruit syrups and cordials for beverages, desserts and culinary applications.",
    icon: "🍓",
    slug: "syrups",
  },
  {
    id: "cream",
    name: "Cream & Dairy",
    description: "Fresh cream, butter and dairy essentials for professional kitchens.",
    icon: "🥛",
    slug: "cream",
  },
  {
    id: "cheese",
    name: "Cheese",
    description: "Artisan and commercial cheese varieties for culinary and retail use.",
    icon: "🧀",
    slug: "cheese",
  },
  {
    id: "sauces",
    name: "Sauces",
    description: "Cooking sauces, condiments and dressings for professional food preparation.",
    icon: "🥫",
    slug: "sauces",
  },
  {
    id: "frozen",
    name: "Frozen Foods",
    description: "Quality frozen ingredients and ready-to-use items for professional kitchens.",
    icon: "❄️",
    slug: "frozen",
  },
  {
    id: "ghee",
    name: "Ghee & Dairy Fats",
    description: "Traditional ghee and premium dairy fats for authentic cooking and baking.",
    icon: "🧈",
    slug: "ghee",
  },
  {
    id: "fondant",
    name: "Fondant & Bakery",
    description: "Professional fondant, decorations and bakery ingredients for creative confectionery.",
    icon: "🎂",
    slug: "fondant",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export const categorySlugs = categories.map((c) => c.slug);