"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Filter, ChevronLeft, ChevronRight, Edit, Trash2, Eye, CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { useBulkEnquiry } from "@/lib/bulk-enquiry";

interface Product {
  id: string;
  name: string;
  slug: string;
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
  brand_name?: string;
  category_name?: string;
  brand_slug?: string;
  category_slug?: string;
  primary_image?: string;
  image_alt?: string;
  featured_order?: number;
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

interface ProductFormData {
  name: string;
  slug?: string;
  brand_id: string;
  category_id: string;
  description: string;
  short_description?: string;
  packaging_info?: string;
  specifications?: string;
  featured: boolean;
  active: boolean;
  sort_order: number;
  primary_image?: string;
  image_alt?: string;
}

export function ProductListClient() {
  const [products, setProducts] = useState<{
    data: Product[];
    pagination: { page: number; limit: number; total: number; totalPages: number };
  }>({
    data: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Partial<ProductFormData>>({
    name: "",
    brand_id: "",
    category_id: "",
    description: "",
    short_description: "",
    packaging_info: "",
    specifications: "",
    featured: false,
    active: true,
    sort_order: 0,
  });
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    brand: "",
    active: "",
    featured: "",
    page: 1,
    limit: 20,
    sort: "featured",
  });

  // Categories and brands for dropdowns
  const [categories, setCategories] = useState<Array<{ id: string; name: string; slug: string }>>([]);
  const [brands, setBrands] = useState<Array<{ id: string; name: string; slug: string }>>([]);

  const fetchProducts = useCallback(async () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, String(value));
    });
    try {
      setLoading(true);
      const response = await fetch(`/api/products?${params.toString()}`);
      const data = await response.json();
      if (data.success && data.data) {
        setProducts(data as unknown as ProductsResponse);
      } else {
        setError(data.error || "Failed to fetch products");
      }
    } catch (error) {
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, String(value));
      });
      try {
        if (!cancelled) setLoading(true);
        const response = await fetch(`/api/products?${params.toString()}`);
        const data = await response.json();
        if (cancelled) return;
        if (data.success && data.data) {
          setProducts(data as unknown as ProductsResponse);
        } else {
          setError(data.error || "Failed to fetch products");
        }
      } catch (error) {
        if (!cancelled) setError("Failed to fetch products");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [fetchProducts, filters]);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [categoriesRes, brandsRes] = await Promise.all([
          fetch("/api/categories?active=true"),
          fetch("/api/brands?active=true"),
        ]);
        const [categoriesData, brandsData] = await Promise.all([
          categoriesRes.json(),
          brandsRes.json(),
        ]);
        if (categoriesData.success) setCategories(categoriesData.data);
        if (brandsData.success) setBrands(brandsData.data);
      } catch (error) {
        console.warn("Failed to fetch filter options:", error);
      }
    };
    fetchOptions();
  }, []);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const handleSortChange = (sort: string) => {
    setFilters((prev) => ({ ...prev, sort: prev.sort === "featured" && prev.sort === sort ? "name-asc" : sort, page: 1 }));
  };

  const openCreateModal = () => {
    setFormData({
      name: "",
      brand_id: "",
      category_id: "",
      description: "",
      short_description: "",
      packaging_info: "",
      specifications: "",
      featured: false,
      active: true,
      sort_order: 0,
    });
    setEditingProduct(null);
    setIsCreating(true);
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      brand_id: product.brand_id || "",
      category_id: product.category_id || "",
      description: product.description,
      short_description: product.short_description || "",
      packaging_info: product.packaging_info || "",
      specifications: product.specifications || "",
      featured: product.featured,
      active: product.active,
      sort_order: product.sort_order,
    });
    setEditingProduct(product);
    setIsCreating(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const response = await fetch(`/admin/api/products/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
      });
      const data = await response.json();
      if (data.success) {
        fetchProducts();
      } else {
        alert(data.error || "Failed to delete product");
      }
    } catch (error) {
      alert("Failed to delete product");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const url = editingProduct ? `/admin/api/products/${editingProduct.id}` : "/admin/api/products";
      const method = editingProduct ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setIsCreating(false);
        setEditingProduct(null);
        fetchProducts();
      } else {
        alert(data.error || "Failed to save product");
      }
    } catch (error) {
      alert("Failed to save product");
    }
  };

  const handleCloseModal = () => {
    setIsCreating(false);
    setEditingProduct(null);
    setFormData({
      name: "",
      brand_id: "",
      category_id: "",
      description: "",
      short_description: "",
      packaging_info: "",
      specifications: "",
      featured: false,
      active: true,
      sort_order: 0,
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent" />
        <span className="sr-only">Loading products...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-heading-1 font-semibold text-text-primary">Products</h1>
          <p className="text-body text-text-secondary mt-1">Manage your product catalogue</p>
        </div>
        <Button onClick={openCreateModal} variant="primary" size="lg">
          <Plus className="h-5 w-5 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-surface-elevated rounded-2xl p-6 border border-border-light mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="w-full"
            />
          </div>
          <Select
            value={filters.category}
            onChange={(e) => handleFilterChange("category", e.target.value)}
            className="w-full sm:w-48"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>{cat.name}</option>
            ))}
          </Select>
          <Select
            value={filters.brand}
            onChange={(e) => handleFilterChange("brand", e.target.value)}
            className="w-full sm:w-48"
          >
            <option value="">All Brands</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.slug}>{brand.name}</option>
            ))}
          </Select>
          <Select
            value={filters.active}
            onChange={(e) => handleFilterChange("active", e.target.value)}
            className="w-full sm:w-36"
          >
            <option value="">All</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </Select>
          <Select
            value={filters.featured}
            onChange={(e) => handleFilterChange("featured", e.target.value)}
            className="w-full sm:w-36"
          >
            <option value="">All</option>
            <option value="true">Featured</option>
            <option value="false">Not Featured</option>
          </Select>
          <Select
            value={filters.sort}
            onChange={(e) => handleFilterChange("sort", e.target.value)}
            className="w-full sm:w-40"
          >
            <option value="featured">Featured First</option>
            <option value="name-asc">Name A–Z</option>
            <option value="name-desc">Name Z–A</option>
            <option value="newest">Newest First</option>
          </Select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-surface-elevated rounded-2xl border border-border-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light">
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Product</th>
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Brand</th>
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Category</th>
                <th className="text-center p-4 text-body-sm font-medium text-text-muted">Status</th>
                <th className="text-center p-4 text-body-sm font-medium text-text-muted">Featured</th>
                <th className="text-center p-4 text-body-sm font-medium text-text-muted">Sort</th>
                <th className="w-32"></th>
              </tr>
            </thead>
            <tbody>
              {products.data.length > 0 ? (
                products.data.map((product) => (
                  <tr key={product.id} className="border-b border-border-light hover:bg-surface">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {product.primary_image ? (
                          <img src={product.primary_image} alt={product.image_alt || product.name} className="w-12 h-12 rounded-lg object-cover" />
                        ) : (
                          <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center">
                            <span className="text-2xl">📦</span>
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-text-primary truncate max-w-xs">{product.name}</p>
                          <p className="text-body-sm text-text-muted truncate max-w-xs">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-body text-text-secondary">{product.brand_name || "-"}</td>
                    <td className="p-4 text-center">
                      {product.active ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-error/10 text-error">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="text-center">
                      {product.featured ? (
                        <CheckCircle className="h-5 w-5 text-success mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-text-muted mx-auto" />
                      )}
                    </td>
                    <td className="text-center text-body-sm text-text-muted">{product.sort_order}</td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-2 rounded-lg bg-surface border border-border-light text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 rounded-lg bg-surface border border-border-light text-text-secondary hover:text-error hover:bg-error/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-8 text-center text-text-secondary" colSpan={7}>
                    No products found. <button onClick={() => setIsCreating(true)} className="text-primary hover:underline ml-2">Add your first product</button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {products.pagination.totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-border-light">
          <p className="text-body-sm text-text-muted">
            Page {products.pagination.page} of {products.pagination.totalPages} ({products.pagination.total} products)
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(products.pagination.page - 1)}
              disabled={products.pagination.page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(products.pagination.page + 1)}
              disabled={products.pagination.page === products.pagination.totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Create/Edit Modal */}
      {(isCreating || editingProduct) && (
        <>
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal={true}
            aria-labelledby={editingProduct ? "edit-product-title" : "create-product-title"}
          >
            <div className="absolute inset-0 bg-black/50" onClick={handleCloseModal} />
            <div className="bg-surface-elevated rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
              <div className="flex items-center justify-between p-6 border-b border-border-light">
                <h2 id={editingProduct ? "edit-product-title" : "create-product-title"} className="text-heading-2 font-semibold text-text-primary">
                  {editingProduct ? "Edit Product" : "Create Product"}
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
                <div className="grid gap-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-body-sm font-medium text-text-primary mb-1.5">
                        Name <span className="text-error">*</span>
                      </label>
                      <Input
                        id="name"
                        value={formData.name ?? ""}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Product name"
                        required
                        maxLength={100}
                      />
                    </div>
                    <div>
                      <label htmlFor="slug" className="block text-body-sm font-medium text-text-primary mb-1.5">
                        Slug
                      </label>
                      <Input
                        id="slug"
                        value={formData.slug ?? ""}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        placeholder="auto-generated from name"
                        disabled
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="brand_id" className="block text-body-sm font-medium text-text-primary mb-1.5">
                        Brand <span className="text-error">*</span>
                      </label>
                      <Select
                        value={formData.brand_id ?? ""}
                        onChange={(e) => setFormData({ ...formData, brand_id: e.target.value })}
                        className="w-full"
                      >
                        <option value="">Select brand</option>
                        {brands.map((b) => (
                          <option key={b.id} value={b.id}>{b.name}</option>
                        ))}
                      </Select>
                    </div>
                    <div>
                      <label htmlFor="category_id" className="block text-body-sm font-medium text-text-primary mb-1.5">
                        Category <span className="text-error">*</span>
                      </label>
                      <Select
                        value={formData.category_id ?? ""}
                        onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                        className="w-full"
                      >
                        <option value="">Select category</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="short_description" className="block text-body-sm font-medium text-text-primary mb-1.5">
                      Short Description
                    </label>
                    <Textarea
                      id="short_description"
                      value={formData.short_description ?? ""}
                      onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                      placeholder="Brief description for listings"
                      rows={3}
                      maxLength={500}
                    />
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-body-sm font-medium text-text-primary mb-1.5">
                      Description
                    </label>
                    <Textarea
                      id="description"
                      value={formData.description ?? ""}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Full product description"
                      rows={5}
                    />
                  </div>

                  <div>
                    <label htmlFor="packaging_info" className="block text-body-sm font-medium text-text-primary mb-1.5">
                      Packaging Information
                    </label>
                    <Input
                      id="packaging_info"
                      value={formData.packaging_info ?? ""}
                      onChange={(e) => setFormData({ ...formData, packaging_info: e.target.value })}
                      placeholder="e.g., 700ml glass bottle"
                    />
                  </div>

                  <div>
                    <label htmlFor="specifications" className="block text-body-sm font-medium text-text-primary mb-1.5">
                      Specifications
                    </label>
                    <Textarea
                      id="specifications"
                      value={formData.specifications ?? ""}
                      onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                      placeholder="Technical specifications, ingredients, etc."
                      rows={4}
                    />
                  </div>

                  <div>
                    <label htmlFor="primary_image" className="block text-body-sm font-medium text-text-primary mb-1.5">
                      Primary Image
                    </label>
                    <input
                      type="file"
                      id="primary_image"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        const uploadFormData = new FormData();
                        uploadFormData.append("file", file);
                        uploadFormData.append("productId", editingProduct?.id ?? "");
                        uploadFormData.append("isPrimary", "true");

                        try {
                          const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
                          const response = await fetch("/admin/api/images", {
                            method: "POST",
                            headers: { "x-csrf-token": csrfToken },
                            body: uploadFormData,
                          });
                          const data = await response.json();
                          if (data.success) {
                            setFormData({ ...formData, primary_image: data.data.url, image_alt: file.name });
                          } else {
                            alert(data.error || "Failed to upload image");
                          }
                        } catch (error) {
                          alert("Failed to upload image");
                        }
                      }}
                    />
                    {formData.primary_image && (
                      <div className="mt-2">
                        <p className="text-body-sm text-text-muted">Current image:</p>
                        <img src={formData.primary_image} alt="" className="mt-2 max-w-xs h-20 object-cover rounded-lg" />
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, primary_image: "", image_alt: "" })}
                          className="text-sm text-error hover:underline mt-1"
                        >
                          Remove image
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="featured" className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="featured"
                        checked={formData.featured ?? false}
                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                        className="h-4 w-4 rounded border-border-medium text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      />
                      <label htmlFor="featured" className="text-body-sm font-medium text-text-primary">Featured</label>
                    </label>
                  </div>
                  <div>
                    <label htmlFor="active" className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="active"
                        checked={formData.active ?? true}
                        onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                        className="h-4 w-4 rounded border-border-medium text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      />
                      <label htmlFor="active" className="text-body-sm font-medium text-text-primary">Active</label>
                    </label>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border-light">
                    <Button variant="outline" size="md" onClick={handleCloseModal} className="flex-1">
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" size="lg" disabled={!formData.name || !formData.brand_id || !formData.category_id} className="flex-1">
                      {editingProduct ? "Update Product" : "Create Product"}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
