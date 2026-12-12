import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Save } from "lucide-react";

import {
  useCreateProductMutation,
  useGetProductCategoriesQuery,
  useGetProductBrandsQuery,
} from "../../services/api/productApi";

import type { ProductRequest } from "../../services/api/productApi";

const AddProduct = () => {
  const navigate = useNavigate();

  const [createProduct, { isLoading }] = useCreateProductMutation();
  const { data: categoriesData } = useGetProductCategoriesQuery();
  const { data: brandsData } = useGetProductBrandsQuery();

  const [form, setForm] = useState<ProductRequest>({
    name: "",
    description: "",
    price: 0,
    salePrice: null,
    categoryId: null,
    brandId: null,
    sku: "",
    status: "active",
    isFeatured: false,
  });

  const [error, setError] = useState("");

  const updateField = (
    field: keyof ProductRequest,
    value: string | number | boolean | null,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || form.price <= 0) {
      setError("Product name aur valid price required hain.");
      return;
    }

    try {
      await createProduct({
        ...form,
        name: form.name.trim(),
        sku: form.sku?.trim() || undefined,
        description: form.description?.trim() || undefined,
        salePrice: form.salePrice || null,
      }).unwrap();

      navigate("/admin/products");
    } catch (err) {
      const apiError = err as { data?: { message?: string } };
      setError(apiError.data?.message || "Product create nahi ho saka.");
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/admin/products")}
          className="rounded-xl border border-gray-200 p-2 hover:bg-gray-100"
        >
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-[#202020]">Add Product</h1>
          <p className="mt-1 text-sm text-gray-500">
            Create a new product for your store.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="grid gap-5 rounded-2xl border border-gray-200 bg-white p-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <h2 className="font-semibold text-[#202020]">Basic Information</h2>
          </div>

          <label className="space-y-2">
            <span className="text-sm font-medium">Product Name *</span>
            <input
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#A66D70]"
              placeholder="Enter product name"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">SKU</span>
            <input
              value={form.sku || ""}
              onChange={(e) => updateField("sku", e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#A66D70]"
              placeholder="Enter SKU"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Category</span>
            <select
              value={form.categoryId ?? ""}
              onChange={(e) =>
                updateField("categoryId", e.target.value ? Number(e.target.value) : null)
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3"
            >
              <option value="">Select category</option>
              {(categoriesData?.data ?? []).map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Brand</span>
            <select
              value={form.brandId ?? ""}
              onChange={(e) =>
                updateField("brandId", e.target.value ? Number(e.target.value) : null)
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3"
            >
              <option value="">Select brand</option>
              {(brandsData?.data ?? []).map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-medium">Description</span>
            <textarea
              rows={4}
              value={form.description || ""}
              onChange={(e) => updateField("description", e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#A66D70]"
              placeholder="Write product description..."
            />
          </label>
        </section>

        <section className="grid gap-5 rounded-2xl border border-gray-200 bg-white p-6 md:grid-cols-2">
          <h2 className="font-semibold md:col-span-2">Pricing & Status</h2>

          <label className="space-y-2">
            <span className="text-sm font-medium">Regular Price (PKR) *</span>
            <input
              required
              min="0.01"
              step="0.01"
              type="number"
              value={form.price || ""}
              onChange={(e) => updateField("price", Number(e.target.value))}
              className="w-full rounded-xl border border-gray-200 px-4 py-3"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Sale Price (PKR)</span>
            <input
              min="0"
              step="0.01"
              type="number"
              value={form.salePrice ?? ""}
              onChange={(e) =>
                updateField("salePrice", e.target.value ? Number(e.target.value) : null)
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Status</span>
            <select
              value={form.status}
              onChange={(e) => updateField("status", e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </select>
          </label>

          <label className="flex items-center gap-3 self-end pb-3">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => updateField("isFeatured", e.target.checked)}
              className="h-4 w-4 accent-[#A66D70]"
            />
            <span className="text-sm font-medium">Featured Product</span>
          </label>
        </section>

        {error && (
          <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-2 rounded-xl bg-[#A66D70] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            <Save size={17} />
            {isLoading ? "Saving..." : "Save Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;