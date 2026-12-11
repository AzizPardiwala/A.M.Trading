"use client";

import { useState, useCallback, useEffect } from "react";
import { Plus, Search, Trash2, CheckCircle, X, Loader2, Image as ImageIcon, Edit } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { motion } from "framer-motion";

interface ImageRecord {
  id: string;
  product_id: string;
  r2_key: string;
  alt_text: string;
  is_primary: number;
  sort_order: number;
  width: number | null;
  height: number | null;
  mime_type: string | null;
  file_size: number | null;
  created_at: string;
  product_name: string;
}

interface ImagesResponse {
  success: boolean;
  data: ImageRecord[];
}

interface ProductOption {
  id: string;
  name: string;
}

export function ImageListClient() {
  const [images, setImages] = useState<ImageRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<ProductOption[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProductId, setUploadProductId] = useState<string>("");
  const [uploadAltText, setUploadAltText] = useState("");
  const [uploadIsPrimary, setUploadIsPrimary] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [replacingId, setReplacingId] = useState<string | null>(null);
  const [replaceFile, setReplaceFile] = useState<File | null>(null);
  const [replaceAltText, setReplaceAltText] = useState("");

  const fetchImages = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedProductId) params.append("productId", selectedProductId);
      const response = await fetch(`/admin/api/images?${params.toString()}`);
      const data = await response.json();
      if (data.success) {
        setImages(data.data || []);
      } else {
        setError(data.error || "Failed to fetch images");
      }
    } catch (error) {
      setError("Failed to fetch images");
    } finally {
      setLoading(false);
    }
  }, [selectedProductId]);

  const fetchProducts = useCallback(async () => {
    try {
      const response = await fetch("/admin/api/products?active=false&limit=1000");
      const data = await response.json();
      if (data.success) {
        setProducts(data.data.map((p: { id: string; name: string }) => ({ id: p.id, name: p.name })));
      }
    } catch (error) {
      console.warn("Failed to fetch products:", error);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const params = new URLSearchParams();
        if (selectedProductId) params.append("productId", selectedProductId);
        const response = await fetch(`/admin/api/images?${params.toString()}`);
        const data = await response.json();
        if (cancelled) return;
        if (data.success) setImages(data.data || []);
        else setError(data.error || "Failed to fetch images");
      } catch {
        if (!cancelled) setError("Failed to fetch images");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [selectedProductId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/admin/api/products?active=false&limit=1000");
        const data = await response.json();
        if (!cancelled && data.success) {
          setProducts(data.data.map((p: { id: string; name: string }) => ({ id: p.id, name: p.name })));
        }
      } catch (error) {
        if (!cancelled) console.warn("Failed to fetch products:", error);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const fileInput = (e.target as HTMLFormElement).querySelector('input[type="file"]') as HTMLInputElement;
    const file = fileInput?.files?.[0];
    if (!file) return alert("Select a file");

    setIsUploading(true);
    try {
      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("productId", uploadProductId);
      formData.append("altText", uploadAltText || file.name);
      formData.append("isPrimary", uploadIsPrimary.toString());

      const response = await fetch("/admin/api/images", {
        method: "POST",
        headers: { "x-csrf-token": csrfToken },
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        fetchImages();
        setUploadProductId("");
        setUploadAltText("");
        setUploadIsPrimary(false);
        fileInput.value = "";
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (error) {
      alert("Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this image? This cannot be undone.")) return;
    try {
      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const response = await fetch(`/admin/api/images/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
      });
      const data = await response.json();
      if (data.success) {
        fetchImages();
        setDeleteConfirmId(null);
      } else {
        alert(data.error || "Delete failed");
      }
    } catch (error) {
      alert("Delete failed");
    }
  };

  const handleSetPrimary = async (id: string, productId: string) => {
    try {
      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const response = await fetch(`/admin/api/images/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
        body: JSON.stringify({ isPrimary: true }),
      });
      const data = await response.json();
      if (data.success) {
        fetchImages();
      } else {
        alert(data.error || "Failed to set primary");
      }
    } catch (error) {
      alert("Failed to set primary");
    }
  };

  const handleReplace = async (id: string) => {
    const fileInput = document.getElementById(`replace-file-${id}`) as HTMLInputElement;
    const file = fileInput?.files?.[0];
    if (!file) return alert("Select a file");

    try {
      const csrfToken = await fetch("/admin/api/csrf-token").then(r => r.json()).then(d => d.token);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("altText", replaceAltText || file.name);

      const response = await fetch(`/admin/api/images/${id}`, {
        method: "PUT",
        headers: { "x-csrf-token": csrfToken },
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        fetchImages();
        setReplacingId(null);
        setReplaceFile(null);
        setReplaceAltText("");
        fileInput.value = "";
      } else {
        alert(data.error || "Replace failed");
      }
    } catch (error) {
      alert("Replace failed");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent" />
        <span className="sr-only">Loading images...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-heading-1 font-semibold text-text-primary">Image Management</h1>
          <p className="text-body text-text-secondary mt-1">Upload and manage product images</p>
        </div>
        <Button onClick={() => setUploadProductId(products[0]?.id || "")} variant="primary" size="lg">
          <Plus className="h-5 w-5 mr-2" />
          Upload Image
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-surface-elevated rounded-2xl p-6 border border-border-light mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <Select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full"
            >
              <option value="">All Products</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </Select>
          </div>
          <div className="text-body-sm text-text-muted">
            {images.length} image{images.length !== 1 ? "s" : ""}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {uploadProductId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setUploadProductId("")}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="bg-surface-elevated rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-heading-2 font-semibold text-text-primary">Upload Image</h2>
              <button onClick={() => setUploadProductId("")} className="p-2 rounded-lg text-text-muted hover:text-text-primary">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label htmlFor="upload-product" className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Product <span className="text-error">*</span>
                </label>
                <Select
                  id="upload-product"
                  value={uploadProductId}
                  onChange={(e) => setUploadProductId(e.target.value)}
                  className="w-full"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </Select>
              </div>
              <div>
                <label htmlFor="upload-file" className="block text-body-sm font-medium text-text-primary mb-1.5">
                  File <span className="text-error">*</span>
                </label>
                <input
                  type="file"
                  id="upload-file"
                  accept="image/jpeg,image/png,image/webp"
                  required
                  className="w-full"
                />
                <p className="text-body-xs text-text-muted mt-1">JPEG, PNG, WebP — max 5MB</p>
              </div>
              <div>
                <label htmlFor="upload-alt" className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Alt Text
                </label>
                <Input
                  id="upload-alt"
                  value={uploadAltText}
                  onChange={(e) => setUploadAltText(e.target.value)}
                  placeholder="Accessibility description"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="upload-primary"
                  checked={uploadIsPrimary}
                  onChange={(e) => setUploadIsPrimary(e.target.checked)}
                  className="h-4 w-4 rounded border-border-medium text-primary"
                />
                <label htmlFor="upload-primary" className="text-body-sm text-text-primary">Set as primary image</label>
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setUploadProductId("")} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={isUploading} className="flex-1">
                  {isUploading ? "Uploading..." : "Upload"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Replace Modal */}
      {replacingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setReplacingId(null)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="bg-surface-elevated rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-heading-2 font-semibold text-text-primary">Replace Image</h2>
              <button onClick={() => setReplacingId(null)} className="p-2 rounded-lg text-text-muted hover:text-text-primary">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); handleReplace(replacingId); }} className="space-y-4">
              <div>
                <label htmlFor={`replace-file-${replacingId}`} className="block text-body-sm font-medium text-text-primary mb-1.5">
                  New File <span className="text-error">*</span>
                </label>
                <input
                  type="file"
                  id={`replace-file-${replacingId}`}
                  accept="image/jpeg,image/png,image/webp"
                  required
                  className="w-full"
                />
              </div>
              <div>
                <label htmlFor="replace-alt" className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Alt Text
                </label>
                <Input
                  id="replace-alt"
                  value={replaceAltText}
                  onChange={(e) => setReplaceAltText(e.target.value)}
                  placeholder="Accessibility description"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setReplacingId(null)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" variant="primary" className="flex-1">
                  Replace
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Images Grid */}
      <div className="bg-surface-elevated rounded-2xl border border-border-light overflow-hidden">
        {images.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
            {images.map((image) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="relative bg-surface rounded-xl overflow-hidden border border-border-light"
              >
                <div className="relative aspect-square bg-background overflow-hidden">
                  <img
                    src={`/api/admin/images?key=${encodeURIComponent(image.r2_key)}`}
                    alt={image.alt_text}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {image.is_primary && (
                    <span className="absolute top-2 left-2 z-10">
                      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-text-inverse bg-primary rounded-full">
                        Primary
                      </span>
                    </span>
                  )}
                </div>
                <div className="p-4 space-y-2">
                  <p className="font-medium text-text-primary truncate">{image.product_name}</p>
                  <p className="text-body-sm text-text-muted truncate">{image.alt_text}</p>
                  <div className="flex items-center justify-between text-body-xs text-text-muted">
                    <span>{Math.round((image.file_size || 0) / 1024)} KB</span>
                    {image.width && image.height && <span>{image.width}×{image.height}</span>}
                  </div>
                  <div className="flex gap-2 pt-2">
                    {!image.is_primary && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleSetPrimary(image.id, image.product_id)}
                        aria-label={`Set ${image.alt_text} as primary`}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Set Primary
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1"
                      onClick={() => setReplacingId(image.id)}
                      aria-label={`Replace ${image.alt_text}`}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Replace
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1 text-error hover:bg-error/10"
                      onClick={() => setDeleteConfirmId(image.id)}
                      aria-label={`Delete ${image.alt_text}`}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>

                {/* Delete Confirmation */}
                {deleteConfirmId === image.id && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10 p-4">
                    <div className="bg-surface-elevated rounded-xl p-6 max-w-sm w-full shadow-xl">
                      <p className="text-text-primary mb-4">Delete this image? This cannot be undone.</p>
                      <div className="flex gap-3">
                        <Button variant="outline" onClick={() => setDeleteConfirmId(null)} className="flex-1">
                          Cancel
                        </Button>
                        <Button variant="error" onClick={() => handleDelete(image.id)} className="flex-1">
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-16 text-center">
            <ImageIcon className="h-16 w-16 text-text-muted mb-4" />
            <h3 className="text-heading-3 font-semibold text-text-primary mb-2">No images found</h3>
            <p className="text-body text-text-muted mb-6">
              {selectedProductId ? "This product has no images yet." : "Upload your first product image."}
            </p>
            <Button onClick={() => setUploadProductId(products[0]?.id || "")} variant="primary">
              <Plus className="h-5 w-5 mr-2" />
              Upload Image
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}