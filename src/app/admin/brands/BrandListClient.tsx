"use client";

import { useState, useCallback, useEffect } from "react";
import { Plus, Search, Edit, Trash2, CheckCircle, X, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";

interface Brand {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo_url?: string;
  sort_order: number;
  active: boolean;
  created_at: string;
  updated_at: string;
}

interface BrandsResponse {
  success: boolean;
  data: Brand[];
}

export function BrandListClient() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    logo_url: "",
    logo_alt: "",
    sort_order: 0,
    active: true,
  });

  const fetchBrands = useCallback(async () => {
    const controller = new AbortController();
    try {
      setLoading(true);
      const response = await fetch("/api/brands?active=false", { signal: controller.signal });
      const data = await response.json();
      if (data.success && data.data) {
        setBrands(data.data);
      } else {
        setError(data.error || "Failed to fetch brands");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setError("Failed to fetch brands");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        if (mounted) setLoading(true);
        const response = await fetch("/api/brands?active=false");
        const data = await response.json();
        if (mounted) {
          if (data.success && data.data) {
            setBrands(data.data);
          } else {
            setError(data.error || "Failed to fetch brands");
          }
        }
      } catch (error) {
        if (mounted) setError("Failed to fetch brands");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, [fetchBrands]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.slug.trim()) {
      alert("Name and slug are required");
      return;
    }

    try {
      // Upload logo image if file selected
      let logoUrl = formData.logo_url;
      const logoFile = (e.target as HTMLFormElement).elements.namedItem("logo_file") as HTMLInputElement;
      if (logoFile?.files?.[0]) {
        const uploadFormData = new FormData();
        uploadFormData.append("file", logoFile.files[0]);
        uploadFormData.append("isPrimary", "true");

        const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
        const uploadResponse = await fetch("/admin/api/images", {
          method: "POST",
          headers: { "x-csrf-token": csrfToken },
          body: uploadFormData,
        });
        const uploadData = await uploadResponse.json();
        if (!uploadData.success) {
          alert(uploadData.error || "Failed to upload logo");
          return;
        }
        logoUrl = uploadData.data.url;
      }

      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const url = editingBrand ? `/admin/api/brands/${editingBrand.id}` : "/admin/api/brands";
      const method = editingBrand ? "PUT" : "POST";
      const response = await fetch(`/admin/api/brands${editingBrand ? `/${editingBrand.id}` : ""}`, {
        method,
        headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
        body: JSON.stringify({ ...formData, logo_url: formData.logo_url }),
      });
      const data = await response.json();
      if (data.success) {
        setBrands(prev => editingBrand
          ? prev.map(b => b.id === editingBrand.id ? { ...data.data } : b)
          : [...prev, data.data]);
        setIsCreating(false);
        setEditingBrand(null);
        setFormData({
          name: "",
          slug: "",
          description: "",
          logo_url: "",
          logo_alt: "",
          sort_order: 0,
          active: true,
        });
      } else {
        alert(data.error || "Failed to save brand");
      }
    } catch (error) {
      alert("Failed to save brand");
    }
  };

  const handleEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setFormData({
      name: brand.name,
      slug: brand.slug,
      description: brand.description || "",
      logo_url: brand.logo_url || "",
      logo_alt: "",
      sort_order: brand.sort_order,
      active: brand.active,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this brand?")) return;
    try {
      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const response = await fetch(`/admin/api/brands/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
      });
      const data = await response.json();
      if (data.success) {
        setBrands(prev => prev.filter(b => b.id !== id));
      } else {
        alert(data.error || "Failed to delete brand");
      }
    } catch (error) {
      alert("Failed to delete brand");
    }
  };

  const handleNewBrand = () => {
    setFormData({
      name: "",
      slug: "",
      description: "",
      logo_url: "",
      logo_alt: "",
      sort_order: 0,
      active: true,
    });
    setEditingBrand(null);
    setIsCreating(true);
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingBrand(null);
    setFormData({
      name: "",
      slug: "",
      description: "",
      logo_url: "",
      logo_alt: "",
      sort_order: 0,
      active: true,
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent" />
        <span className="sr-only">Loading brands...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-heading-1 font-semibold text-text-primary">Brands</h1>
          <p className="text-body text-text-secondary mt-1">Manage product brands</p>
        </div>
        <Button onClick={handleNewBrand} variant="primary" size="lg">
          <Plus className="h-5 w-5 mr-2" />
          Add Brand
        </Button>
      </div>

      {/* Brand Table */}
      <div className="bg-surface-elevated rounded-2xl border border-border-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light bg-surface">
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Logo</th>
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Name</th>
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Slug</th>
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Description</th>
                <th className="text-center p-4 text-body-sm font-medium text-text-muted">Status</th>
                <th className="text-center p-4 text-body-sm font-medium text-text-muted">Sort Order</th>
                <th className="w-32"></th>
              </tr>
            </thead>
            <tbody>
              {brands.length > 0 ? (
                brands.map((brand, index) => (
                  <tr key={brand.id} className="border-b border-border-light hover:bg-surface/50 transition-colors">
                    <td className="p-4">
                      {brand.logo_url && (
                        <img
                          src={brand.logo_url}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="font-medium text-text-primary">{brand.name}</p>
                          <p className="text-body-sm text-text-muted">{brand.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-text-secondary max-w-xs truncate">{brand.slug}</td>
                    <td className="p-4 text-text-secondary max-w-xs truncate">{brand.description || "-"}</td>
                    <td className="p-4 text-center">
                      {brand.active ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-error/10 text-error">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center text-body-sm text-text-muted">{brand.sort_order}</td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(brand)}
                          className="p-2 rounded-lg bg-surface border border-border-light text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          aria-label={`Edit ${brand.name}`}
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(brand.id)}
                          className="p-2 rounded-lg bg-surface border border-border-light text-text-secondary hover:text-error hover:bg-error/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                          aria-label={`Delete ${brand.name}`}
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
                    No brands found. Click &quot;Add Brand&quot; to create your first brand.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {(isCreating || editingBrand) && (
        <>
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal={true}
            aria-labelledby={editingBrand ? "edit-brand-title" : "create-brand-title"}
          >
            <div className="absolute inset-0 bg-black/50" onClick={handleCancel} />
            <div className="bg-surface-elevated rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-xl">
              <div className="flex items-center justify-between p-6 border-b border-border-light">
                <h2 id={editingBrand ? "edit-brand-title" : "create-brand-title"} className="text-heading-2 font-semibold text-text-primary">
                  {editingBrand ? "Edit Brand" : "Create Brand"}
                </h2>
                <button
                  onClick={handleCancel}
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
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Brand name"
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
                        name="slug"
                        value={formData.slug}
                        onChange={handleInputChange}
                        placeholder="auto-generated from name"
                        disabled
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-body-sm font-medium text-text-primary mb-1.5">
                      Description
                    </label>
                    <Textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Brand description"
                      rows={3}
                      maxLength={500}
                    />
                  </div>

                  <div>
                    <label htmlFor="logo_file" className="block text-body-sm font-medium text-text-primary mb-1.5">
                      Logo Image
                    </label>
                    <div className="flex items-center gap-4">
                      <label
                        htmlFor="logo_file"
                        className="flex items-center gap-3 rounded-xl border-2 border-dashed border-border-medium bg-surface/50 p-4 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors"
                      >
                        <Upload className="h-6 w-6 text-text-muted" aria-hidden="true" />
                        <div className="text-left">
                          <p className="text-body font-medium text-text-primary">Upload Logo</p>
                          <p className="text-body-sm text-text-muted">PNG, JPG, WebP up to 5MB</p>
                        </div>
                      </label>
                      <input
                        id="logo_file"
                        name="logo_file"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="sr-only"
                        onChange={(e) => setFormData({ ...formData, logo_alt: e.target.files?.[0]?.name ?? "" })}
                      />
                    </div>
                    {formData.logo_url && (
                      <div className="mt-3">
                        <p className="text-body-sm text-text-muted mb-1">Current logo:</p>
                        <img src={formData.logo_url} alt={formData.logo_alt || "Brand logo"} className="h-16 w-auto rounded-lg object-contain border border-border-light" />
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, logo_url: "", logo_alt: "" })}
                          className="text-sm text-error hover:underline mt-1"
                        >
                          Remove logo
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="logo_alt" className="block text-body-sm font-medium text-text-primary mb-1.5">
                      Logo Alt Text
                    </label>
                    <Input
                      id="logo_alt"
                      name="logo_alt"
                      value={formData.logo_alt}
                      onChange={handleInputChange}
                      placeholder="Alt text for accessibility"
                      disabled={!formData.logo_url}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="sort_order" className="block text-body-sm font-medium text-text-primary mb-1.5">
                        Sort Order
                      </label>
                      <Input
                        id="sort_order"
                        name="sort_order"
                        type="number"
                        value={formData.sort_order}
                        onChange={handleInputChange}
                        min="0"
                      />
                    </div>
                    <div>
                      <label htmlFor="active" className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="active"
                          name="active"
                          checked={formData.active}
                          onChange={handleInputChange}
                          className="h-4 w-4 rounded border-border-medium text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                        />
                        <label htmlFor="active" className="text-body-sm font-medium text-text-primary">Active</label>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border-light">
                  <Button variant="outline" size="md" onClick={handleCancel} className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" size="lg" disabled={!formData.name || !formData.slug} className="flex-1">
                    {editingBrand ? "Update Brand" : "Create Brand"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}