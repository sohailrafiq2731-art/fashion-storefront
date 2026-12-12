import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Crown,
  LoaderCircle,
  RefreshCw,
  Search,
  Star,
} from "lucide-react";
import {
  useGetProductsQuery,
  useUpdateProductMutation,
  type Product,
} from "../../services/api/productApi";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);
}

function FeaturedProducts() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetProductsQuery();

  const [updateProduct, { isLoading: isUpdating }] =
    useUpdateProductMutation();

  const products = data?.data ?? [];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "featured" && product.isFeatured) ||
        (filter === "regular" && !product.isFeatured);

      return matchesSearch && matchesFilter;
    });
  }, [products, search, filter]);

  const featuredCount = products.filter(
    (product) => product.isFeatured,
  ).length;

  const handleToggle = async (product: Product) => {
    setMessage("");

    try {
      await updateProduct({
        id: product.id,
        body: {
          isFeatured: !product.isFeatured,
        },
      }).unwrap();

      setMessage(
        `${product.name} updated successfully.`,
      );
    } catch {
      setMessage(
        `Could not update ${product.name}. Please try again.`,
      );
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3 text-sm text-[#85838A]">
        <LoaderCircle className="animate-spin text-[#A66D70]" />
        Loading products...
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A66D70]">
            KISZARA / Product Management
          </p>

          <h1 className="text-2xl font-semibold text-[#202020] dark:text-white sm:text-3xl">
            Featured Products
          </h1>

          <p className="mt-2 text-sm text-[#85838A]">
            Manage products featured in your store.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refetch()}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#202020] px-5 py-3 text-xs font-semibold text-white hover:bg-[#A66D70]"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </section>

      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-[#E8E3DE] bg-white p-4 text-sm text-[#536B59] dark:border-[#383838] dark:bg-[#262626]">
          <CheckCircle2 size={18} />
          {message}
        </div>
      )}

      {isError && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} />
          Products could not be loaded from the backend.
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#85838A]">
              Total Products
            </p>
            <Star className="text-[#A66D70]" size={20} />
          </div>

          <h2 className="mt-4 text-3xl font-semibold text-[#202020] dark:text-white">
            {products.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#85838A]">
              Featured Products
            </p>
            <Crown className="text-[#A66D70]" size={20} />
          </div>

          <h2 className="mt-4 text-3xl font-semibold text-[#A66D70]">
            {featuredCount}
          </h2>
        </div>
      </section>

      <section className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#85838A]"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-[#E8E3DE] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#A66D70] dark:border-[#383838] dark:bg-[#262626] dark:text-white"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-xl border border-[#E8E3DE] bg-white px-4 py-3 text-sm outline-none dark:border-[#383838] dark:bg-[#262626] dark:text-white"
        >
          <option value="all">All Products</option>
          <option value="featured">Featured Only</option>
          <option value="regular">Non-featured</option>
        </select>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#E8E3DE] bg-white dark:border-[#383838] dark:bg-[#262626]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="border-b border-[#E8E3DE] bg-[#FAF8F5] dark:border-[#383838] dark:bg-[#202020]">
              <tr className="text-xs uppercase tracking-wider text-[#85838A]">
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Featured</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E8E3DE] dark:divide-[#383838]">
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="text-sm hover:bg-[#FAF8F5] dark:hover:bg-[#202020]"
                >
                  <td className="px-6 py-5 font-medium text-[#202020] dark:text-white">
                    {product.name}
                  </td>

                  <td className="px-6 py-5 text-[#85838A]">
                    {product.sku || "—"}
                  </td>

                  <td className="px-6 py-5 text-[#202020] dark:text-white">
                    {formatCurrency(Number(product.price))}
                  </td>

                  <td className="px-6 py-5">
                    <span className="rounded-full bg-[#F4EEED] px-3 py-1 text-xs font-medium capitalize text-[#A66D70]">
                      {product.status}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    {product.isFeatured ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#A66D70]">
                        <Star size={15} fill="currentColor" />
                        Featured
                      </span>
                    ) : (
                      <span className="text-xs text-[#85838A]">
                        Regular
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-5">
                    <button
                      type="button"
                      disabled={isUpdating}
                      onClick={() => void handleToggle(product)}
                      className="rounded-lg bg-[#202020] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#A66D70] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isUpdating
                        ? "Updating..."
                        : product.isFeatured
                          ? "Remove Featured"
                          : "Make Featured"}
                    </button>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-[#85838A]"
                  >
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default FeaturedProducts;