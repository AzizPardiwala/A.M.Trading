"use client";

import { useState, useCallback } from "react";
import { X, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface ProductFiltersState {
  search: string;
  categories: string[];
  brands: string[];
  featuredOnly: boolean;
  sortBy: "featured" | "name-asc" | "name-desc" | "newest";
}

interface ProductFiltersProps {
  categories: FilterOption[];
  brands: FilterOption[];
  filters: ProductFiltersState;
  onChange: (next: ProductFiltersState) => void;
  onClear: () => void;
}

export function ProductFilters({
  categories,
  brands,
  filters,
  onChange,
  onClear,
}: ProductFiltersProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    categories: true,
    brands: false,
  });
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const activeFilterCount =
    filters.categories.length +
    filters.brands.length +
    (filters.featuredOnly ? 1 : 0) +
    (filters.search ? 1 : 0);

  const toggleCategory = (value: string) =>
    onChange({
      ...filters,
      categories: filters.categories.includes(value)
        ? filters.categories.filter((c) => c !== value)
        : [...filters.categories, value],
    });

  const toggleBrand = (value: string) =>
    onChange({
      ...filters,
      brands: filters.brands.includes(value)
        ? filters.brands.filter((b) => b !== value)
        : [...filters.brands, value],
    });

  return (
    <>
      {/* Mobile Filter Trigger */}
      <Button
        variant="secondary"
        size="md"
        className="lg:hidden w-full justify-between"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-expanded={isMobileOpen}
        aria-controls="mobile-filters"
      >
        <span className="flex items-center gap-2">
          <Filter className="h-4 w-4" aria-hidden="true" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-medium text-text-inverse bg-primary rounded-full">
              {activeFilterCount}
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${isMobileOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </Button>

      {/* Desktop Filters Sidebar / Mobile Modal */}
      <aside
        id="mobile-filters"
        className={`
          lg:block ${isMobileOpen ? "block fixed inset-0 z-50 lg:hidden" : "hidden"}
        `}
        aria-label="Product filters"
      >
        {isMobileOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileOpen(false)}
            aria-hidden="true"
          />
        )}

        <div
          className={`
            bg-surface-elevated border-l border-border-medium
            lg:w-72 lg:flex lg:flex-col lg:h-full
            ${isMobileOpen ? "fixed inset-y-0 right-0 z-50 w-full max-w-sm lg:hidden" : ""}
            flex flex-col
          `}
          role="complementary"
          aria-label="Filter products"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border-light">
            <div>
              <span className="inline-block px-3 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full">
                Filters
              </span>
              <h3 className="text-heading-3 font-semibold text-text-primary mt-1">
                Refine Results
              </h3>
            </div>
            {activeFilterCount > 0 && (
              <Button variant="ghost" size="sm" onClick={onClear} aria-label="Clear all filters">
                <X className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                Clear All
              </Button>
            )}
          </div>

          {/* Search */}
          <div className="p-4 border-b border-border-light">
            <Input
              type="search"
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
              aria-label="Search products"
              className="w-full"
            />
          </div>

          {/* Categories */}
          <div className="p-4 border-b border-border-light">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-body font-semibold text-text-primary">Categories</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setOpenSections((p) => ({ ...p, categories: !p.categories }))}
                aria-expanded={openSections.categories}
                aria-controls="categories-list"
                aria-label="Toggle categories"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openSections.categories ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </Button>
            </div>
            <div
              id="categories-list"
              className={`space-y-2 transition-all duration-200 ease-out ${
                openSections.categories ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
              }`}
            >
              {categories.map((category) => (
                <label key={category.value} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category.value)}
                    onChange={() => toggleCategory(category.value)}
                    className="h-4 w-4 rounded border-border-medium text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    aria-label={category.label}
                  />
                  <span className="text-body-sm text-text-primary group-hover:text-primary transition-colors">
                    {category.label}
                  </span>
                  {category.count !== undefined && (
                    <span className="ml-auto text-body-sm text-text-muted bg-surface px-2 py-0.5 rounded-full">
                      {category.count}
                    </span>
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div className="p-4 border-b border-border-light">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-body font-semibold text-text-primary">Brands</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setOpenSections((p) => ({ ...p, brands: !p.brands }))}
                aria-expanded={openSections.brands}
                aria-controls="brands-list"
                aria-label="Toggle brands"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openSections.brands ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </Button>
            </div>
            <div
              id="brands-list"
              className={`space-y-2 transition-all duration-200 ease-out ${
                openSections.brands ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
              }`}
            >
              {brands.map((brand) => (
                <label key={brand.value} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand.value)}
                    onChange={() => toggleBrand(brand.value)}
                    className="h-4 w-4 rounded border-border-medium text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    aria-label={brand.label}
                  />
                  <span className="text-body-sm text-text-primary group-hover:text-primary transition-colors">
                    {brand.label}
                  </span>
                  {brand.count !== undefined && (
                    <span className="ml-auto text-body-sm text-text-muted bg-surface px-2 py-0.5 rounded-full">
                      {brand.count}
                    </span>
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* Featured Only */}
          <div className="p-4 border-b border-border-light">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.featuredOnly}
                onChange={(e) => onChange({ ...filters, featuredOnly: e.target.checked })}
                className="h-4 w-4 rounded border-border-medium text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label="Show featured products only"
              />
              <span className="text-body-sm text-text-primary">Featured products only</span>
            </label>
          </div>

          {/* Sort */}
          <div className="p-4">
            <label
              htmlFor="catalogue-sort"
              className="block mb-2 text-body-sm font-medium text-text-primary"
            >
              Sort By
            </label>
            <select
              id="catalogue-sort"
              value={filters.sortBy}
              onChange={(e) =>
                onChange({ ...filters, sortBy: e.target.value as ProductFiltersState["sortBy"] })
              }
              className="w-full px-4 py-2.5 text-body border border-input-border rounded-lg bg-input-bg text-text-primary focus:outline-none focus:ring-2 focus:ring-border-focus focus:border-border-focus"
              aria-label="Sort products by"
            >
              <option value="featured">Featured First</option>
              <option value="name-asc">Name A–Z</option>
              <option value="name-desc">Name Z–A</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>
      </aside>
    </>
  );
}

const defaultFilters: ProductFiltersState = {
  search: "",
  categories: [],
  brands: [],
  featuredOnly: false,
  sortBy: "featured",
};

export function useProductFilters(initialFilters: Partial<ProductFiltersState> = {}) {
  const [filters, setFilters] = useState<ProductFiltersState>({
    ...defaultFilters,
    ...initialFilters,
  });

  const clearFilters = useCallback(() => setFilters(defaultFilters), []);

  return { filters, setFilters, clearFilters };
}
