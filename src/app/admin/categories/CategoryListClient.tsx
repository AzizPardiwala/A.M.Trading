"use client";

import { useState, useCallback, useEffect } from "react";
import { Plus, Search, Edit, Trash2, CheckCircle, X, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  image_alt?: string;
  sort_order: number;
  active: boolean;
  created_at: string;
  updated_at: string;
}

interface CategoriesResponse {
  success: boolean;
  data: Category[];
}

export function CategoryListClient() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    image_url: "",
    image_alt: "",
    sort_order: 0,
    active: true,
  });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const fetchCategories = useCallback(async () => {
    const controller = new AbortController();
    try {
      setLoading(true);
      const response = await fetch("/api/categories?active=false", { signal: controller.signal });
      const data = await response.json();
      if (data.success && data.data) {
        setCategories(data.data);
      } else {
        setError(data.error || "Failed to fetch categories");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setError("Failed to fetch categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        if (mounted) setLoading(true);
        const response = await fetch("/api/categories?active=false");
        const data = await response.json();
        if (mounted) {
          if (data.success && data.data) {
            setCategories(data.data);
          } else {
            setError(data.error || "Failed to fetch categories");
          }
        }
      } catch (error) {
        if (mounted) setError("Failed to fetch categories");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, [fetchCategories]);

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
      // Upload image if file selected
      let imageUrl = formData.image_url;
      const imageFile = (e.target as HTMLFormElement).elements.namedItem("image_file") as HTMLInputElement;
      if (imageFile?.files?.[0]) {
        const uploadFormData = new FormData();
        uploadFormData.append("file", imageFile.files[0]);
        uploadFormData.append("isPrimary", "true");

        const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
        const uploadResponse = await fetch("/admin/api/images", {
          method: "POST",
          headers: { "x-csrf-token": csrfToken },
          body: uploadFormData,
        });
        const uploadData = await uploadResponse.json();
        if (!uploadData.success) {
          alert(uploadData.error || "Failed to upload image");
          return;
        }
        imageUrl = uploadData.data.url;
      }

      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const url = editingCategory ? `/admin/api/categories/${editingCategory.id}` : "/admin/api/categories";
      const method = editingCategory ? "PUT" : "POST";
      const response = await fetch(`/admin/api/categories${editingCategory ? `/${editingCategory.id}` : ""}`, {
        method,
        headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
        body: JSON.stringify({ ...formData, image_url: formData.image_url }),
      });
      const data = await response.json();
      if (data.success) {
        setCategories(prev => editingCategory
          ? prev.map(c => c.id === editingCategory.id ? { ...data.data } : c)
          : [...prev, data.data]);
        setIsCreating(false);
        setEditingCategory(null);
        setFormData({
          name: "",
          slug: "",
          description: "",
          image_url: "",
          image_alt: "",
          sort_order: 0,
          active: true,
        });
      } else {
        alert(data.error || "Failed to save category");
      }
    } catch (error) {
      alert("Failed to save category");
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description || "",
      image_url: category.image_url || "",
      image_alt: category.image_alt || "",
      sort_order: category.sort_order,
      active: category.active,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    try {
      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const response = await fetch(`/admin/api/categories/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
      });
      const data = await response.json();
      if (data.success) {
        setCategories(prev => prev.filter(c => c.id !== id));
      } else {
        alert(data.error || "Failed to delete category");
      }
    } catch (error) {
      alert("Failed to delete category");
    }
  };

  const handleNewCategory = () => {
    setFormData({
      name: "",
      slug: "",
      description: "",
      image_url: "",
      image_alt: "",
      sort_order: 0,
      active: true,
    });
    setEditingCategory(null);
    setIsCreating(true);
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingCategory(null);
    setFormData({
      name: "",
      slug: "",
      description: "",
      image_url: "",
      image_alt: "",
      sort_order: 0,
      active: true,
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent" />
        <span className="sr-only">Loading categories...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-heading-1 font-semibold text-text-primary">Categories</h1>
          <p className="text-body text-text-secondary mt-1">Manage product categories</p>
        </div>
        <Button onClick={handleNewCategory} variant="primary" size="lg">
          <Plus className="h-5 w-5 mr-2" />
          Add Category
        </Button>
      </div>

      {/* Category Table */}
      <div className="bg-surface-elevated rounded-2xl border border-border-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light bg-surface">
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Image</th>
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Name</th>
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Slug</th>
                <th className="text-left p-4 text-body-sm font-medium text-text-muted">Description</th>
                <th className="text-center p-4 text-body-sm font-medium text-text-muted">Status</th>
                <th className="text-center p-4 text-body-sm font-medium text-text-muted">Sort Order</th>
                <th className="w-32"></th>
              </tr>
            </thead>
            <tbody>
              {categories.length > 0 ? (
                categories.map((category, index) => (
                  <tr key={category.id} className="border-b border-border-light hover:bg-surface/50 transition-colors">
                    <td className="p-4">
                      {category.image_url && (
                        <img
                          src={category.image_url}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="font-medium text-text-primary">{category.name}</p>
                          <p className="text-body-sm text-text-muted">{category.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-text-secondary max-w-xs truncate">{category.slug}</td>
                    <td className="p-4 text-text-secondary max-w-xs truncate">{category.description || "-"}</td>
                    <td className="p-4 text-center">
                      {category.active ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-error/10 text-error">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center text-body-sm text-text-muted">{category.sort_order}</td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(category)}
                          className="p-2 rounded-lg bg-surface border border-border-light text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          aria-label={`Edit ${category.name}`}
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          className="p-2 rounded-lg bg-surface border border-border-light text-text-secondary hover:text-error hover:bg-error/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                          aria-label={`Delete ${category.name}`}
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
                    No categories found. Click &quot;Add Category&quot; to create your first category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}