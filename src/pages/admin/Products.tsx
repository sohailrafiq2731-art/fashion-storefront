import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  Plus,
  Search,
  RefreshCw,
  Trash2,
  Pencil,
  Package,
  AlertCircle,
} from "lucide-react";
import {
  useGetProductsQuery,
  useDeleteProductMutation,
} from "../../services/api/productApi";

function Products() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetProductsQuery();

  const [deleteProduct, { isLoading: isDeleting }] =
    useDeleteProductMutation();

  const products = data?.data ?? [];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        (product.sku ?? "").toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "all" || product.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [products, search, status]);

  async function handleDelete(id: number, name: string) {
    if (!window.confirm(`Delete "${name}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteProduct(id).unwrap();
    } catch {
      window.alert("Product could not be deleted. Please try again.");
    }
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold">Products</h1>
          <p className="mt-1 text-sm text-[#85838A] dark:text-[#A3A3A3]">
            Manage your store products.
          </p>
        </div>

        <Link
          to="/admin/products/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#202020] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A66D70] dark:bg-[#A66D70]"
        >
          <Plus size={17} />
          Add Product
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E8E3DE] bg-white p-4 dark:border-[#383838] dark:bg-[#202020]">
          <Package size={19} className="text-[#A66D70]" />
          <p className="mt-3 text-2xl font-semibold">{products.length}</p>
          <p className="mt-1 text-xs text-[#85838A]">Total Products</p>
        </div>

        <div className="rounded-2xl border border-[#E8E3DE] bg-white p-4 dark:border-[#383838] dark:bg-[#202020]">
          <p className="text-2xl font-semibold">
            {products.filter((p) => p.status === "active").length}
          </p>
          <p className="mt-1 text-xs text-[#85838A]">Active Products</p>
        </div>

        <div className="col-span-2 rounded-2xl border border-[#E8E3DE] bg-white p-4 dark:border-[#383838] dark:bg-[#202020] sm:col-span-1">
          <p className="text-2xl font-semibold">
            {products.filter((p) => p.status === "inactive").length}
          </p>
          <p className="mt-1 text-xs text-[#85838A]">Inactive Products</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85838A]"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by product name or SKU..."
            className="w-full rounded-xl border border-[#E8E3DE] bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#A66D70] dark:border-[#383838] dark:bg-[#202020]"
          />
        </div>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-[#E8E3DE] bg-white px-4 py-3 text-sm outline-none focus:border-[#A66D70] dark:border-[#383838] dark:bg-[#202020]"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="draft">Draft</option>
        </select>

        <button
          type="button"
          onClick={() => refetch()}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#E8E3DE] px-4 py-3 text-sm hover:border-[#A66D70] dark:border-[#383838]"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E8E3DE] bg-white dark:border-[#383838] dark:bg-[#202020]">
        {isLoading ? (
          <div className="py-16 text-center text-sm text-[#85838A]">
            Loading products...
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-3 py-16">
            <AlertCircle size={28} className="text-red-500" />
            <p className="text-sm text-red-500">
              Failed to load products from the backend.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-lg bg-[#202020] px-4 py-2 text-xs text-white dark:bg-[#A66D70]"
            >
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <Package size={30} className="mx-auto text-[#A3A3A3]" />
            <p className="mt-3 text-sm font-medium">No products found</p>
            <p className="mt-1 text-xs text-[#85838A]">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="border-b border-[#E8E3DE] bg-[#FAF8F5] dark:border-[#383838] dark:bg-[#292929]">
                <tr className="text-[11px] uppercase tracking-wider text-[#85838A]">
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">SKU</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Featured</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#EEE9E5] dark:divide-[#383838]">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="text-sm">
                    <td className="px-5 py-4">
                      <p className="font-semibold">{product.name}</p>
                      <p className="mt-1 text-xs text-[#85838A]">
                        ID: {product.id}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-xs text-[#85838A]">
                      {product.sku || "—"}
                    </td>

                    <td className="px-5 py-4 font-medium">
                      {formatPrice(Number(product.price))}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-semibold capitalize ${
                          product.status === "active"
                            ? "bg-green-50 text-green-700"
                            : product.status === "inactive"
                              ? "bg-red-50 text-red-600"
                              : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-xs">
                      {product.isFeatured ? "Yes" : "No"}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/admin/products/${product.id}/edit`}
                          aria-label={`Edit ${product.name}`}
                          className="rounded-lg border border-[#E8E3DE] p-2 text-[#85838A] hover:border-[#A66D70] hover:text-[#A66D70] dark:border-[#444444]"
                        >
                          <Pencil size={15} />
                        </Link>

                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() =>
                            handleDelete(product.id, product.name)
                          }
                          aria-label={`Delete ${product.name}`}
                          className="rounded-lg border border-[#E8E3DE] p-2 text-red-500 hover:bg-red-50 disabled:opacity-50 dark:border-[#444444]"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-xs text-[#85838A]">
        Showing {filteredProducts.length} of {products.length} products
      </p>
    </section>
  );
}

export default Products;