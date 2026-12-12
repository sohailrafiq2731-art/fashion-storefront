import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Tag,
  Trash2,
  TicketPercent,
  LoaderCircle,
  X,
  CheckCircle2,
  AlertCircle,
  Power,
} from "lucide-react";

import {
  useGetCouponsQuery,
  useCreateCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
} from "../../services/api/couponApi";

import type {
  Coupon,
  CouponRequest,
} from "../../services/api/couponApi";

const formatPKR = (value: number | string) =>
  `Rs. ${Number(value || 0).toLocaleString("en-PK")}`;

function Coupons() {
  const { data, isLoading, isError, refetch } = useGetCouponsQuery();

  const [createCoupon, { isLoading: isCreating }] =
    useCreateCouponMutation();

  const [updateCoupon, { isLoading: isUpdating }] =
    useUpdateCouponMutation();

  const [deleteCoupon, { isLoading: isDeleting }] =
    useDeleteCouponMutation();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState<CouponRequest>({
    code: "",
    discountType: "percentage",
    discountValue: 10,
    minOrderAmount: 0,
    maxUses: null,
    expiryDate: null,
    isActive: true,
  });

  const coupons = data?.data ?? [];

  const filteredCoupons = useMemo(() => {
    return coupons.filter((coupon) => {
      const matchesSearch = coupon.code
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "active" && coupon.isActive) ||
        (filter === "inactive" && !coupon.isActive);

      return matchesSearch && matchesFilter;
    });
  }, [coupons, search, filter]);

  const activeCount = coupons.filter((item) => item.isActive).length;
  const inactiveCount = coupons.length - activeCount;

  const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    try {
      await createCoupon({
        ...form,
        code: form.code.trim().toUpperCase(),
        discountValue: Number(form.discountValue),
        minOrderAmount: Number(form.minOrderAmount || 0),
        maxUses:
          form.maxUses === null || form.maxUses === undefined
            ? null
            : Number(form.maxUses),
      }).unwrap();

      setMessage("Coupon created successfully.");
      setShowForm(false);

      setForm({
        code: "",
        discountType: "percentage",
        discountValue: 10,
        minOrderAmount: 0,
        maxUses: null,
        expiryDate: null,
        isActive: true,
      });
    } catch (error) {
      setMessage(
        (error as { data?: { message?: string } })?.data?.message ||
          "Failed to create coupon.",
      );
    }
  };

  const handleToggle = async (coupon: Coupon) => {
    try {
      await updateCoupon({
        id: coupon.id,
        body: { isActive: !coupon.isActive },
      }).unwrap();

      setMessage("Coupon status updated.");
    } catch (error) {
      setMessage(
        (error as { data?: { message?: string } })?.data?.message ||
          "Failed to update coupon.",
      );
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this coupon?")) {
      return;
    }

    try {
      await deleteCoupon(id).unwrap();
      setMessage("Coupon deleted successfully.");
    } catch (error) {
      setMessage(
        (error as { data?: { message?: string } })?.data?.message ||
          "Failed to delete coupon.",
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-gray-500">Marketing / Promotions</p>
          <h1 className="mt-1 text-2xl font-bold text-[#202020] dark:text-white">
            Discounts & Coupons
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your store discount codes.
          </p>
        </div>

        <button
          onClick={() => {
            setMessage("");
            setShowForm(true);
          }}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#A66D70] px-5 py-3 text-sm font-semibold text-white hover:bg-[#925c60]"
        >
          <Plus size={18} />
          Create Coupon
        </button>
      </div>

      {message && (
        <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 text-sm dark:border-gray-700 dark:bg-[#202020]">
          <span>{message}</span>
          <button onClick={() => setMessage("")}>
            <X size={17} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Coupons"
          value={coupons.length}
          icon={<TicketPercent size={21} />}
        />
        <StatCard
          title="Active Coupons"
          value={activeCount}
          icon={<CheckCircle2 size={21} />}
        />
        <StatCard
          title="Inactive Coupons"
          value={inactiveCount}
          icon={<AlertCircle size={21} />}
        />
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-[#202020] sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search coupon code..."
            className="w-full rounded-lg border border-gray-200 bg-transparent py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#A66D70] dark:border-gray-700"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none dark:border-gray-700 dark:bg-[#202020]"
        >
          <option value="all">All Coupons</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-[#202020]">
        {isLoading ? (
          <div className="flex justify-center py-16">
            <LoaderCircle className="animate-spin text-[#A66D70]" size={30} />
          </div>
        ) : isError ? (
          <div className="space-y-3 py-14 text-center">
            <p className="text-sm text-red-500">
              Failed to load coupons from backend.
            </p>
            <button
              onClick={() => refetch()}
              className="rounded-lg bg-[#A66D70] px-4 py-2 text-sm text-white"
            >
              Retry
            </button>
          </div>
        ) : filteredCoupons.length === 0 ? (
          <div className="py-16 text-center">
            <Tag className="mx-auto mb-3 text-gray-400" size={35} />
            <p className="font-medium text-gray-600 dark:text-gray-300">
              No coupons found
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Create a coupon to get started.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-[#292929]">
                <tr>
                  <th className="px-5 py-4">Coupon</th>
                  <th className="px-5 py-4">Discount</th>
                  <th className="px-5 py-4">Min. Order</th>
                  <th className="px-5 py-4">Usage</th>
                  <th className="px-5 py-4">Expiry</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredCoupons.map((coupon) => (
                  <tr key={coupon.id}>
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#202020] dark:text-white">
                        {coupon.code}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        ID: {coupon.id}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-semibold">
                      {coupon.discountType === "percentage"
                        ? `${coupon.discountValue}%`
                        : formatPKR(coupon.discountValue)}
                    </td>

                    <td className="px-5 py-4">
                      {formatPKR(coupon.minOrderAmount)}
                    </td>

                    <td className="px-5 py-4">
                      {coupon.usedCount} / {coupon.maxUses ?? "Unlimited"}
                    </td>

                    <td className="px-5 py-4">
                      {coupon.expiryDate
                        ? new Date(coupon.expiryDate).toLocaleDateString()
                        : "No expiry"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          coupon.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {coupon.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleToggle(coupon)}
                          disabled={isUpdating}
                          title="Toggle status"
                          className="rounded-lg border border-gray-200 p-2 hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:hover:bg-gray-700"
                        >
                          <Power size={16} />
                        </button>

                        <button
                          onClick={() => setSelectedCoupon(coupon)}
                          title="View coupon"
                          className="rounded-lg border border-gray-200 px-3 py-2 text-xs hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-700"
                        >
                          View
                        </button>

                        <button
                          onClick={() => handleDelete(coupon.id)}
                          disabled={isDeleting}
                          title="Delete coupon"
                          className="rounded-lg border border-red-200 p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 size={16} />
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

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleCreate}
            className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl bg-white p-6 dark:bg-[#202020]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Create Coupon</h2>
              <button type="button" onClick={() => setShowForm(false)}>
                <X size={20} />
              </button>
            </div>

            <FormField label="Coupon Code">
              <input
                required
                value={form.code}
                onChange={(event) =>
                  setForm({ ...form, code: event.target.value.toUpperCase() })
                }
                placeholder="e.g. SAVE20"
                className="form-input"
              />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Discount Type">
                <select
                  value={form.discountType}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      discountType: event.target.value as
                        | "percentage"
                        | "fixed",
                    })
                  }
                  className="form-input"
                >
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed Amount</option>
                </select>
              </FormField>

              <FormField label="Discount Value">
                <input
                  required
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.discountValue}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      discountValue: Number(event.target.value),
                    })
                  }
                  className="form-input"
                />
              </FormField>
            </div>

            <FormField label="Minimum Order Amount">
              <input
                type="number"
                min="0"
                value={form.minOrderAmount ?? 0}
                onChange={(event) =>
                  setForm({
                    ...form,
                    minOrderAmount: Number(event.target.value),
                  })
                }
                className="form-input"
              />
            </FormField>

            <FormField label="Maximum Uses">
              <input
                type="number"
                min="1"
                value={form.maxUses ?? ""}
                onChange={(event) =>
                  setForm({
                    ...form,
                    maxUses: event.target.value
                      ? Number(event.target.value)
                      : null,
                  })
                }
                placeholder="Leave empty for unlimited"
                className="form-input"
              />
            </FormField>

            <FormField label="Expiry Date">
              <input
                type="date"
                value={form.expiryDate ?? ""}
                onChange={(event) =>
                  setForm({
                    ...form,
                    expiryDate: event.target.value || null,
                  })
                }
                className="form-input"
              />
            </FormField>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isActive ?? true}
                onChange={(event) =>
                  setForm({ ...form, isActive: event.target.checked })
                }
              />
              Active coupon
            </label>

            <button
              type="submit"
              disabled={isCreating}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A66D70] py-3 font-semibold text-white disabled:opacity-50"
            >
              {isCreating && (
                <LoaderCircle size={18} className="animate-spin" />
              )}
              {isCreating ? "Creating..." : "Create Coupon"}
            </button>
          </form>
        </div>
      )}

      {selectedCoupon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 dark:bg-[#202020]">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Coupon Details</h2>
              <button onClick={() => setSelectedCoupon(null)}>
                <X size={20} />
              </button>
            </div>

            <Detail label="Code" value={selectedCoupon.code} />
            <Detail
              label="Discount"
              value={
                selectedCoupon.discountType === "percentage"
                  ? `${selectedCoupon.discountValue}%`
                  : formatPKR(selectedCoupon.discountValue)
              }
            />
            <Detail
              label="Minimum Order"
              value={formatPKR(selectedCoupon.minOrderAmount)}
            />
            <Detail
              label="Used"
              value={`${selectedCoupon.usedCount} times`}
            />
            <Detail
              label="Maximum Uses"
              value={String(selectedCoupon.maxUses ?? "Unlimited")}
            />
            <Detail
              label="Expiry"
              value={
                selectedCoupon.expiryDate
                  ? new Date(selectedCoupon.expiryDate).toLocaleDateString()
                  : "No expiry"
              }
            />
            <Detail
              label="Status"
              value={selectedCoupon.isActive ? "Active" : "Inactive"}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-[#202020]">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#A66D70]/10 text-[#A66D70]">
        {icon}
      </div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-gray-100 pb-3 text-sm dark:border-gray-700">
      <span className="text-gray-500">{label}</span>
      <span className="text-right font-semibold">{value}</span>
    </div>
  );
}

export default Coupons;