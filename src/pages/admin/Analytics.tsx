import { useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  BarChart3,
  CalendarDays,
  Package,
  RefreshCw,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import { useGetOrdersQuery } from "../../services/api/orderApi";
import { useGetProductsQuery } from "../../services/api/productApi";
import { useGetCustomersQuery } from "../../services/api/customerApi";
import { useGetAdminDashboardQuery } from "../../services/api/adminApi";

function formatCurrency(value: number | string | undefined) {
  const amount = Number(value ?? 0);

  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

function Analytics() {
  const [period, setPeriod] = useState("all");

  const {
    data: ordersResponse,
    isLoading: ordersLoading,
    isError: ordersError,
    refetch: refetchOrders,
  } = useGetOrdersQuery();

  const {
    data: productsResponse,
    isLoading: productsLoading,
    isError: productsError,
    refetch: refetchProducts,
  } = useGetProductsQuery();

  const {
    data: customersResponse,
    isLoading: customersLoading,
    isError: customersError,
    refetch: refetchCustomers,
  } = useGetCustomersQuery();

  const {
    data: dashboardResponse,
    isLoading: dashboardLoading,
    isError: dashboardError,
    refetch: refetchDashboard,
  } = useGetAdminDashboardQuery();

  const orders = ordersResponse?.data ?? [];
  const products = productsResponse?.data ?? [];
  const customers = (customersResponse?.data ?? []).filter(
    (customer) => customer.role?.toLowerCase() === "customer"
  );

  const filteredOrders = useMemo(() => {
    if (period === "all") return orders;

    const now = new Date();
    const days = Number(period);
    const cutoff = new Date(now);
    cutoff.setDate(now.getDate() - days);

    return orders.filter((order) => {
      const date = new Date(order.createdAt);
      return !Number.isNaN(date.getTime()) && date >= cutoff;
    });
  }, [orders, period]);

  const totalRevenue = filteredOrders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + Number(order.finalAmount ?? 0), 0);

  const statusCounts = [
    { label: "Pending", value: filteredOrders.filter((o) => o.status === "pending").length },
    { label: "Confirmed", value: filteredOrders.filter((o) => o.status === "confirmed").length },
    { label: "Processing", value: filteredOrders.filter((o) => o.status === "processing").length },
    { label: "Shipped", value: filteredOrders.filter((o) => o.status === "shipped").length },
    { label: "Delivered", value: filteredOrders.filter((o) => o.status === "delivered").length },
    { label: "Cancelled", value: filteredOrders.filter((o) => o.status === "cancelled").length },
  ];

  const dashboardStats = dashboardResponse?.data?.statistics;

  const isLoading =
    ordersLoading || productsLoading || customersLoading || dashboardLoading;

  const isError =
    ordersError || productsError || customersError || dashboardError;

  const handleRefresh = () => {
    void refetchOrders();
    void refetchProducts();
    void refetchCustomers();
    void refetchDashboard();
  };

  const cards = [
    {
      title: "Total Orders",
      value: filteredOrders.length.toLocaleString(),
      icon: ShoppingBag,
    },
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      icon: Wallet,
    },
    {
      title: "Total Products",
      value: products.length.toLocaleString(),
      icon: Package,
    },
    {
      title: "Total Customers",
      value: customers.length.toLocaleString(),
      icon: Users,
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3 text-sm text-[#85838A]">
        <RefreshCw size={22} className="animate-spin text-[#A66D70]" />
        Loading analytics...
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A66D70]">
            KISZARA / Reports
          </p>
          <h1 className="text-2xl font-semibold text-[#202020] dark:text-white sm:text-3xl">
            Analytics
          </h1>
          <p className="mt-2 text-sm text-[#85838A] dark:text-[#A3A3A3]">
            Store performance based on available backend records.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="rounded-xl border border-[#E8E3DE] bg-white px-4 py-3 text-sm text-[#202020] outline-none dark:border-[#383838] dark:bg-[#262626] dark:text-white"
          >
            <option value="all">All time</option>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>

          <button
            type="button"
            onClick={handleRefresh}
            className="flex items-center gap-2 rounded-xl bg-[#202020] px-5 py-3 text-xs font-semibold text-white hover:bg-[#A66D70]"
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>
      </section>

      {isError && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          Some analytics data could not be loaded. Check the affected backend API.
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[#E8E3DE] bg-white p-5 shadow-sm dark:border-[#383838] dark:bg-[#262626]"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#85838A] dark:text-[#A3A3A3]">
                  {card.title}
                </p>
                <div className="rounded-xl bg-[#F4EEED] p-3 text-[#A66D70] dark:bg-[#3B3032]">
                  <Icon size={19} />
                </div>
              </div>

              <h2 className="mt-5 text-2xl font-semibold text-[#202020] dark:text-white">
                {card.value}
              </h2>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#E8E3DE] bg-white p-6 dark:border-[#383838] dark:bg-[#262626]">
          <div className="flex items-center gap-3">
            <BarChart3 className="text-[#A66D70]" size={21} />
            <div>
              <h2 className="font-semibold text-[#202020] dark:text-white">
                Order Status
              </h2>
              <p className="mt-1 text-xs text-[#85838A]">
                Orders grouped by their current status
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            {statusCounts.map((item) => {
              const percentage =
                filteredOrders.length > 0
                  ? (item.value / filteredOrders.length) * 100
                  : 0;

              return (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-[#6F6B70] dark:text-[#B5B5B5]">
                      {item.label}
                    </span>
                    <span className="font-semibold text-[#202020] dark:text-white">
                      {item.value}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#F1EEEA] dark:bg-[#383838]">
                    <div
                      className="h-full rounded-full bg-[#A66D70] transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E8E3DE] bg-white p-6 dark:border-[#383838] dark:bg-[#262626]">
          <div className="flex items-center gap-3">
            <Activity className="text-[#A66D70]" size={21} />
            <div>
              <h2 className="font-semibold text-[#202020] dark:text-white">
                Backend Statistics
              </h2>
              <p className="mt-1 text-xs text-[#85838A]">
                Values returned by the admin dashboard endpoint
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8E3DE] pb-4 dark:border-[#383838]">
              <span className="text-sm text-[#85838A]">Total Users</span>
              <strong className="text-[#202020] dark:text-white">
                {dashboardStats?.totalUsers ?? "Unavailable"}
              </strong>
            </div>

            <div className="flex items-center justify-between border-b border-[#E8E3DE] pb-4 dark:border-[#383838]">
              <span className="text-sm text-[#85838A]">Total Suppliers</span>
              <strong className="text-[#202020] dark:text-white">
                {dashboardStats?.totalSuppliers ?? "Unavailable"}
              </strong>
            </div>

            <div className="flex items-center justify-between border-b border-[#E8E3DE] pb-4 dark:border-[#383838]">
              <span className="text-sm text-[#85838A]">Backend Total Sales</span>
              <strong className="text-[#A66D70]">
                {dashboardStats
                  ? formatCurrency(dashboardStats.totalSales)
                  : "Unavailable"}
              </strong>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-[#85838A]">Date Range</span>
              <span className="flex items-center gap-2 text-sm text-[#202020] dark:text-white">
                <CalendarDays size={15} />
                {period === "all" ? "All time" : `Last ${period} days`}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#E8E3DE] bg-white p-6 dark:border-[#383838] dark:bg-[#262626]">
        <div className="flex items-center gap-3">
          <Package className="text-[#A66D70]" size={21} />
          <div>
            <h2 className="font-semibold text-[#202020] dark:text-white">
              Product Overview
            </h2>
            <p className="mt-1 text-xs text-[#85838A]">
              Product records returned by the backend
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-[#FAF8F5] p-4 dark:bg-[#202020]">
            <p className="text-xs text-[#85838A]">Total Products</p>
            <h3 className="mt-2 text-xl font-semibold text-[#202020] dark:text-white">
              {products.length}
            </h3>
          </div>

          <div className="rounded-xl bg-[#FAF8F5] p-4 dark:bg-[#202020]">
            <p className="text-xs text-[#85838A]">Active Products</p>
            <h3 className="mt-2 text-xl font-semibold text-[#202020] dark:text-white">
              {products.filter((product) => product.status === "active").length}
            </h3>
          </div>

          <div className="rounded-xl bg-[#FAF8F5] p-4 dark:bg-[#202020]">
            <p className="text-xs text-[#85838A]">Inactive Products</p>
            <h3 className="mt-2 text-xl font-semibold text-[#202020] dark:text-white">
              {products.filter((product) => product.status === "inactive").length}
            </h3>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-between border-t border-[#E8E3DE] pt-5 dark:border-[#383838]">
        <p className="text-xs text-[#85838A]">
          KISZARA Analytics
        </p>
        <p className="text-xs text-[#85838A]">
          Based on available backend data
        </p>
      </section>
    </div>
  );
}

export default Analytics;