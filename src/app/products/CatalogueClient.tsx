"use client";

import { useMemo, useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFilters } from "@/components/product/ProductFilters";
import { useBulkEnquiry } from "@/lib/bulk-enquiry";
import { SectionHeader } from "@/components/ui/Section";

interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription?: string;
  description: string;
  packagingInfo?: string;
  specifications?: string;
  featured: boolean;
  active: boolean;
  sortOrder: number;
  primaryImage?: string;
  imageAlt?: string;
  brandId: string;
  categoryId: string;
  brandName?: string;
  categoryName?: string;
  brandSlug?: string;
  categorySlug?: string;
  featuredOrder?: number;
  // Computed properties for UI compatibility
  imageUrl?: string;
  brand?: string;
  category?: string;
  createdAt?: string;
}

interface ProductsResponse {
  success: boolean;
  data: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface CategoryOption {
  value: string;
  label: string;
  count: number;
}

interface BrandOption {
  value: string;
  label: string;
  count: number;
}

export function CatalogueClient() {
  const { addItem, totalItems } = useBulkEnquiry();
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState({
    search: "",
    categories: [] as string[],
    brands: [] as string[],
    featuredOnly: false,
    sortBy: "featured" as "featured" | "name-asc" | "name-desc" | "newest",
  });

  const [categoryOptions, setCategoryOptions] = useState<{ value: string; label: string; count: number }[]>([]);
  const [brandOptions, setBrandOptions] = useState<{ value: string; label: string; count: number }[]>([]);
  const [isLoadingOptions, setIsLoadingOptions] = useState(true);

  // Fetch products from API
  const fetchProducts = useCallback(async (page = 1) => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = new URLSearchParams({
        limit: "1000",
        page: "1",
      });
      const response = await fetch(`/api/products?${queryParams.toString()}`);
      const data = await response.json();
      if (data.success && data.data) {
        setAllProducts(data.data);
        setProducts(data.data);
      } else {
        setError(data.error || "Failed to fetch products");
      }
    } catch (error) {
      setError("Failed to fetch products");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch category and brand options
  useEffect(() => {
    const fetchOptions = async () => {
      setIsLoadingOptions(true);
      try {
        const [categoriesRes, brandsRes] = await Promise.all([
          fetch("/api/categories?active=true"),
          fetch("/api/brands?active=true"),
        ]);
        const [categoriesData, brandsData] = await Promise.all([
          categoriesRes.json(),
          brandsRes.json(),
        ]);

        if (categoriesData.success) {
          setCategoryOptions(categoriesData.data.map((c: { slug: string; name: string }) => ({
            value: c.slug,
            label: c.name,
            count: 0, // Could be populated from API if needed
          })));
        }
        if (brandsData.success) {
          setBrandOptions(brandsData.data.map((b: { slug: string; name: string }) => ({
            value: b.slug,
            label: b.name,
            count: 0,
          })));
        }
      } catch (error) {
        console.warn("Failed to fetch filter options:", error);
      } finally {
        setIsLoadingOptions(false);
      }
    };
    fetchOptions();
  }, []);

  // Filter products client-side based on filters
  const filteredProducts = useMemo(() => {
    let result = allProducts;

    if (filters.search) {
      const search = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.shortDescription?.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.brandName?.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.categoryName?.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.categories.length > 0) {
      result = result.filter((p) => p.categorySlug && filters.categories.includes(p.categorySlug));
    }

    if (filters.brands.length > 0) {
      result = result.filter((p) => p.brandSlug && filters.brands.includes(p.brandSlug));
    }

    if (filters.featuredOnly) {
      result = result.filter((p) => p.featured);
    }

    // Sort
    const sortBy = filters.sortBy;
    switch (sortBy) {
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "newest":
        result.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
        break;
      case "featured":
      default:
        result.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return a.sortOrder - b.sortOrder;
        });
    }

    return result;
  }, [allProducts, filters]);

  const handleAddToBulkList = (product: {
    id: string;
    name: string;
    brandName?: string;
    categoryName?: string;
    shortDescription?: string;
    primaryImage?: string;
    imageAlt?: string;
    packagingInfo?: string;
  }) => {
    addItem({
      id: product.id,
      name: product.name,
      brand: product.brandName,
      category: product.categoryName,
      shortDescription: product.shortDescription,
      imageUrl: product.primaryImage,
      imageAlt: product.imageAlt,
      packagingInfo: product.packagingInfo,
    });
  };

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      categories: [],
      brands: [],
      featuredOnly: false,
      sortBy: "featured",
    });
  };

  if (isLoading) {
    return (
      <Container size="xl">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent" />
          <span className="sr-only">Loading products...</span>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container size="xl">
        <div className="text-center py-16">
          <p className="text-body text-text-secondary mb-4">Failed to load products.</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container size="xl">
      <section className="py-16 lg:py-24" aria-labelledby="catalogue-heading">
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-medium text-accent bg-accent/10 rounded-full mb-4">
            Our Catalogue
          </span>
          <h1 id="catalogue-heading" className="text-display font-semibold text-text-primary mb-6">
            Product Catalogue
          </h1>
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
            Browse our complete range of premium food products for professional kitchens.
            Use the filters to narrow down your selection.
          </p>
        </motion.header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="sticky top-24">
              <div
                className="flex items-center justify-between p-4 border-b border-border-light"
                aria-label="Product filters"
              >
                <h3 className="text-heading-3 font-semibold text-text-primary">Filters</h3>
                <button
                  onClick={() => setFilters({
                    search: "",
                    categories: [],
                    brands: [],
                    featuredOnly: false,
                    sortBy: "featured",
                  })}
                  className="text-body-sm text-accent hover:underline"
                  aria-label="Clear all filters"
                >
                  Clear all
                </button>
              </div>

              <div className="p-4 border-b border-border-light">
                <label
                  htmlFor="catalogue-search"
                  className="block text-body-sm font-medium text-text-primary mb-2"
                >
                  Search
                </label>
                <input
                  id="catalogue-search"
                  type="search"
                  placeholder="Search products..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-surface border border-border-light text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                  aria-label="Search products"
                />
              </div>

              <div>
                <h4 className="px-4 py-2 text-body-sm font-medium text-text-primary">Categories</h4>
                <div className="px-4 pb-4 space-y-2 max-h-60 overflow-y-auto">
                  {categoryOptions.map((cat) => (
                    <label
                      key={cat.value}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.categories.includes(cat.value)}
                        onChange={(e) =>
                          setFilters({
                            ...filters,
                            categories: e.target.checked
                              ? [...filters.categories, cat.value]
                              : filters.categories.filter((c) => c !== cat.value),
                          })
                        }
                        className="h-4 w-4 rounded border-border-medium text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      />
                      <span className="text-body-sm text-text-secondary group-hover:text-text-primary transition-colors">
                        {cat.label}
                      </span>
                      {cat.count > 0 && (
                        <span className="ml-auto text-body-sm text-text-muted bg-surface px-2 py-0.5 rounded-full">
                          {cat.count}
                        </span>
                      )}
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-border-light pt-4">
                <h4 className="px-4 py-2 text-body-sm font-medium text-text-primary">Brands</h4>
                <div className="px-4 pb-4 space-y-2 max-h-60 overflow-y-auto">
                  {brandOptions.map((brand) => (
                    <label
                      key={brand.value}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.brands.includes(brand.value)}
                        onChange={(e) =>
                          setFilters({
                            ...filters,
                            brands: e.target.checked
                              ? [...filters.brands, brand.value]
                              : filters.brands.filter((b) => b !== brand.value),
                          })
                        }
                        className="h-4 w-4 rounded border-border-medium text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      />
                      <span className="text-body-sm text-text-secondary group-hover:text-primary transition-colors">
                        {brand.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-border-light pt-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.featuredOnly}
                    onChange={(e) =>
                      setFilters({ ...filters, featuredOnly: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-border-medium text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  />
                  <span className="text-body-sm text-text-secondary">Featured products only</span>
                </label>
              </div>

              <div className="p-4 border-t border-border-light">
                <label
                  htmlFor="catalogue-sort"
                  className="block text-body-sm font-medium text-text-primary mb-2"
                >
                  Sort by
                </label>
                <select
                  id="catalogue-sort"
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters({ ...filters, sortBy: e.target.value as typeof filters.sortBy })
                  }
                  className="w-full px-4 py-2 rounded-lg bg-surface border border-border-light text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  aria-label="Sort products by"
                >
                  <option value="featured">Featured First</option>
                  <option value="name-asc">Name A–Z</option>
                  <option value="name-desc">Name Z–A</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>

              {Object.keys(filters).some(
                (key) => {
                  const value = filters[key as keyof typeof filters];
                  if (Array.isArray(value)) return value.length > 0;
                  if (typeof value === "string") return value.length > 0;
                  return false;
                }) && (
                <button
                  onClick={() =>
                    setFilters({
                      search: "",
                      categories: [],
                      brands: [],
                      featuredOnly: false,
                      sortBy: "featured",
                    })
                  }
                  className="w-full px-4 py-2 text-body-sm text-text-muted bg-surface border border-border-light rounded-lg hover:bg-surface-hover transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <p className="text-body text-text-secondary" role="status" aria-live="polite">
                  Showing <span className="font-semibold text-text-primary">{filteredProducts.length}</span> of {allProducts.length} products
                </p>
                {totalItems > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-text-inverse bg-primary rounded-full">
                    {totalItems} selected
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4">
                <label htmlFor="catalogue-sort" className="text-body-sm font-medium text-text-secondary">
                  Sort by:
                </label>
                <select
                  id="catalogue-sort"
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters({ ...filters, sortBy: e.target.value as typeof filters.sortBy })
                  }
                  className="px-4 py-2 text-body border border-border-medium rounded-lg bg-input-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-border-focus focus:border-border-focus"
                  aria-label="Sort products by"
                >
                  <option value="featured">Featured First</option>
                  <option value="name-asc">Name A–Z</option>
                  <option value="name-desc">Name Z–A</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>
            </div>

            {/* Results */}
            {filteredProducts.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
              >
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
                  >
                    <ProductCard
                      id={product.id}
                      name={product.name}
                      brand={product.brandName}
                      category={product.categoryName}
                      shortDescription={product.shortDescription}
                      imageUrl={product.primaryImage}
                      imageAlt={product.imageAlt}
                      packagingInfo={product.packagingInfo}
                      featured={product.featured}
                      onWhatsAppClick={(id) => console.log("WhatsApp click:", id)}
                      onAddToBulkList={() => handleAddToBulkList({
                        id: product.id,
                        name: product.name,
                        brandName: product.brandName,
                        categoryName: product.categoryName,
                        shortDescription: product.shortDescription,
                        primaryImage: product.primaryImage,
                        imageAlt: product.imageAlt,
                        packagingInfo: product.packagingInfo,
                      })}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-16">
                <p className="text-body text-text-secondary mb-2">
                  No products found matching your criteria.
                </p>
                <p className="text-body-sm text-text-muted mb-6">
                  Try adjusting your search or clearing filters.
                </p>
                <Button variant="outline" size="md" onClick={handleClearFilters}>
                  Clear all filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </section>
    </Container>
  );
}

export default CatalogueClient;