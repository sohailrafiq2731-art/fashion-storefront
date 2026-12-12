    import { useCallback, useEffect, useMemo, useState } from "react";
    import { Link } from "react-router";
    import {
    AlertCircle,
    ArrowRight,
    ArrowUpRight,
    Bell,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Package,
    RefreshCw,
    ShoppingBag,
    Truck,
    UserRound,
    Users,
    Wallet,
    Layers3,
    Boxes,
    RotateCcw,
    } from "lucide-react";

    // API CONFIGURATION
    const API_URL = (
    import.meta.env.VITE_API_BASE_URL || "/api/v1"
    ).replace(/\/+$/, "");

    // BACKEND RESPONSE TYPES
    interface DashboardStats {
    totalUsers: number;
    totalProducts: number;
    totalOrders: number;
    totalCustomers: number;
    totalSuppliers: number;
    totalSales: number;
    }

    interface MonthlySale {
    month: number;
    totalSales: number;
    }

    interface AdminDashboardResponse {
    statistics: DashboardStats;
    orderStatistics: {
        pending: number;
        delivered: number;
        cancelled: number;
    };
    recentOrders: Order[];
    monthlySales: MonthlySale[];
    }

    interface Order {
    id: number | string;
    userId: number | string;
    orderNumber?: string;
    totalAmount?: number | string;
    discountAmount?: number | string;
    finalAmount?: number | string;
    status: string;
    createdAt: string;
    updatedAt?: string;
    }

    interface Customer {
    id: number | string;
    fullName: string;
    email: string;
    phone?: string;
    role: string;
    status?: string;
    isActive?: boolean;
    createdAt: string;
    }

    interface Product {
    id: number | string;
    name: string;
    sku?: string;
    price?: number | string;
    salePrice?: number | string;
    status?: string;
    categoryId?: number | string;
    createdAt?: string;
    }

    interface Category {
    id: number | string;
    name: string;
    isActive?: boolean;
    }

    interface InventoryItem {
    id: number | string;
    productId: number | string;
    quantity: number | string;
    reservedQuantity?: number | string;
    lowStockLimit?: number | string;
    product?: Product;
    }

    interface ReturnRequest {
    id: number | string;
    orderId: number | string;
    userId: number | string;
    reason: string;
    status: "requested" | "approved" | "rejected" | "received" | "refunded" | string;
    createdAt: string;
    }

    interface AdminNotification {
    id: number | string;
    userId: number | string;
    title: string;
    message: string;
    type?: string;
    isRead: boolean;
    createdAt: string;
    }

    interface DashboardData {
    stats: DashboardStats;
    orderStatistics: AdminDashboardResponse["orderStatistics"];
    recentOrders: Order[];
    monthlySales: MonthlySale[];
    orders: Order[];
    customers: Customer[];
    products: Product[];
    categories: Category[];
    inventory: InventoryItem[];
    returns: ReturnRequest[];
    notifications: AdminNotification[];
    }

    interface ApiEnvelope<T> {
    success?: boolean;
    message?: string;
    data?: T;
    }

    const EMPTY_STATS: DashboardStats = {
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalSuppliers: 0,
    totalSales: 0,
    };

    // API HELPER
    async function fetchApi<T>(endpoint: string, token: string): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
        method: "GET",
        headers: {
  Authorization: `Bearer ${token}`,
  Accept: "application/json",
  "ngrok-skip-browser-warning": "true",
},
    });

    const raw = await response.text();
    let result: ApiEnvelope<T> | T;

    try {
        result = raw ? JSON.parse(raw) : {};
    } catch {
        throw new Error(`Server returned an invalid response (${response.status}).`);
    }

    const envelope = result as ApiEnvelope<T>;

    if (!response.ok) {
        throw new Error(
        envelope.message || `Request failed with status ${response.status}.`
        );
    }

    if (envelope.success === false) {
        throw new Error(envelope.message || "Unable to fetch data.");
    }

    if (
        result &&
        typeof result === "object" &&
        Object.prototype.hasOwnProperty.call(result, "data")
    ) {
        return envelope.data as T;
    }

    return result as T;
    }

    function normalizeArray<T>(
    payload: unknown,
    possibleKeys: string[] = []
    ): T[] {
    if (Array.isArray(payload)) return payload;

    if (payload && typeof payload === "object") {
        const record = payload as Record<string, unknown>;

        for (const key of possibleKeys) {
        if (Array.isArray(record[key])) return record[key] as T[];
        }
    }

    return [];
    }

    // FORMAT HELPERS
    function formatCurrency(value: number | string | undefined) {
    const amount = Number(value ?? 0);
    return new Intl.NumberFormat("en-PK", {
        style: "currency",
        currency: "PKR",
        maximumFractionDigits: 0,
    }).format(Number.isFinite(amount) ? amount : 0);
    }

    function formatDate(value?: string) {
    if (!value) return "N/A";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "N/A";

    return date.toLocaleDateString("en-PK", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
    }

    function getStatusStyle(status?: string) {
    switch (status?.toLowerCase()) {
        case "delivered":
        case "active":
        case "approved":
        case "refunded":
        return "bg-green-50 text-green-700";
        case "confirmed":
        return "bg-blue-50 text-blue-700";
        case "processing":
        case "received":
        return "bg-purple-50 text-purple-700";
        case "shipped":
        return "bg-indigo-50 text-indigo-700";
        case "cancelled":
        case "blocked":
        case "rejected":
        return "bg-red-50 text-red-700";
        default:
        return "bg-yellow-50 text-yellow-700";
    }
    }

    function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
    }

    

    function SectionTitle({
    title,
    subtitle,
    }: {
    title: string;
    subtitle: string;
    }) {
    return (
        <div>
        <h2 className="text-base font-semibold text-[#202020] dark:text-white">
            {title}
        </h2>
        <p className="mt-1 text-xs text-[#85838A] dark:text-[#A3A3A3]">
            {subtitle}
        </p>
        </div>
    );
    }

    function MetricCard({
    title,
    value,
    icon: Icon,
    highlight = false,
    note,
    }: {
    title: string;
    value: string;
    icon: typeof ShoppingBag;
    highlight?: boolean;
    note: string;
    }) {
    return (
        <div
        className={`rounded-2xl p-5 shadow-sm ${
            highlight
            ? "bg-[#A66D70] text-white"
            : "border border-[#E8E3DE] bg-white dark:border-[#383838] dark:bg-[#262626]"
        }`}
        >
        <div className="flex items-center justify-between">
            <p
            className={`text-sm font-medium ${
                highlight ? "text-white/85" : "text-[#85838A] dark:text-[#A3A3A3]"
            }`}
            >
            {title}
            </p>
            <div
            className={`flex size-10 items-center justify-center rounded-full ${
                highlight
                ? "bg-white/15"
                : "bg-[#F4EEED] text-[#A66D70] dark:bg-[#3B3032]"
            }`}
            >
            <Icon size={19} />
            </div>
        </div>
        <h2
            className={`mt-5 text-2xl font-semibold tracking-tight sm:text-3xl ${
            highlight ? "text-white" : "text-[#202020] dark:text-white"
            }`}
        >
            {value}
        </h2>
        <p
            className={`mt-4 text-xs ${
            highlight ? "text-white/80" : "text-[#85838A] dark:text-[#A3A3A3]"
            }`}
        >
            {note}
        </p>
        </div>
    );
    }

    // ADMIN DASHBOARD
    function AdminDashboard() {
    const [dashboard, setDashboard] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);
    const [apiErrors, setApiErrors] = useState<string[]>([]);
    const [availability, setAvailability] = useState({
        stats: false,
        orders: false,
        users: false,
        products: false,
        categories: false,
        inventory: false,
        returns: false,
        notifications: false,
    });

    const loadDashboard = useCallback(async () => {
        const token = localStorage.getItem("kiszara-token");

        if (!token) {
        throw new Error(
            "Admin token not found. Please login with an authorized admin account."
        );
        }

        // All eight dashboard endpoints are requested independently.
        const endpoints = [
        { key: "stats", label: "Dashboard statistics", path: "/admin/dashboard" },
        { key: "orders", label: "Orders", path: "/orders" },
        { key: "users", label: "Customers", path: "/admin/users?limit=100" },
        { key: "products", label: "Products", path: "/products" },
        { key: "categories", label: "Categories", path: "/categories" },
        { key: "inventory", label: "Inventory", path: "/inventory" },
        { key: "returns", label: "Returns", path: "/returns" },
        { key: "notifications", label: "Notifications", path: "/notifications" },
        ] as const;

        const results = await Promise.allSettled(
        endpoints.map((endpoint) => fetchApi<unknown>(endpoint.path, token))
        );

        const nextAvailability = {
        stats: results[0].status === "fulfilled",
        orders: results[1].status === "fulfilled",
        users: results[2].status === "fulfilled",
        products: results[3].status === "fulfilled",
        categories: results[4].status === "fulfilled",
        inventory: results[5].status === "fulfilled",
        returns: results[6].status === "fulfilled",
        notifications: results[7].status === "fulfilled",
        };
        setAvailability(nextAvailability);

        const failed = results.flatMap((result, index) =>
        result.status === "rejected"
            ? [`${endpoints[index].label}: ${
                result.reason instanceof Error
                ? result.reason.message
                : "Request failed"
            }`]
            : []
        );
        setApiErrors(failed);

        if (results.every((result) => result.status === "rejected")) {
        throw new Error("All dashboard API requests failed. Check backend and authentication.");
        }

        const valueAt = (index: number) =>
        results[index].status === "fulfilled" ? results[index].value : null;

        const dashboardPayload = valueAt(0) as AdminDashboardResponse | null;

const stats = dashboardPayload?.statistics ?? EMPTY_STATS;

const orderStatistics = dashboardPayload?.orderStatistics ?? {
  pending: 0,
  delivered: 0,
  cancelled: 0,
};

const recentOrdersFromApi = dashboardPayload?.recentOrders ?? [];
const monthlySalesFromApi = dashboardPayload?.monthlySales ?? [];

        const orders = normalizeArray<Order>(valueAt(1), ["orders", "rows"]);
        const allUsers = normalizeArray<Customer>(valueAt(2), [
        "users",
        "customers",
        "rows",
        ]);
        const customers = allUsers.filter(
        (user) => user.role?.toLowerCase() === "customer"
        );
        const products = normalizeArray<Product>(valueAt(3), ["products", "rows"]);
        const categories = normalizeArray<Category>(valueAt(4), [
        "categories",
        "rows",
        ]);
        const inventory = normalizeArray<InventoryItem>(valueAt(5), [
        "inventory",
        "items",
        "rows",
        ]);
        const returns = normalizeArray<ReturnRequest>(valueAt(6), [
        "returns",
        "rows",
        ]);
        const notifications = normalizeArray<AdminNotification>(valueAt(7), [
        "notifications",
        "rows",
        ]);
setDashboard({
  stats,
  orderStatistics,
  recentOrders: recentOrdersFromApi,
  monthlySales: monthlySalesFromApi,
  orders,
  customers,
  products,
  categories,
  inventory,
  returns,
  notifications,
});

        setError("");
    }, []);

    useEffect(() => {
        let active = true;

        const run = async () => {
        setLoading(true);
        setError("");

        try {
            await loadDashboard();
        } catch (err) {
            if (active) {
            setError(
                err instanceof Error ? err.message : "Unable to load dashboard data."
            );
            }
        } finally {
            if (active) setLoading(false);
        }
        };

        void run();
        return () => {
        active = false;
        };
    }, [loadDashboard, refreshKey]);

    const handleRefresh = async () => {
        setRefreshing(true);
        setError("");

        try {
        await loadDashboard();
        } catch (err) {
        setError(
            err instanceof Error ? err.message : "Unable to refresh dashboard data."
        );
        } finally {
        setRefreshing(false);
        }
    };

    const stats = dashboard?.stats ?? EMPTY_STATS;
    const orders = dashboard?.orders ?? [];
    const customers = dashboard?.customers ?? [];
    const products = dashboard?.products ?? [];
    const categories = dashboard?.categories ?? [];
    const inventory = dashboard?.inventory ?? [];
    const returns = dashboard?.returns ?? [];
    const notifications = dashboard?.notifications ?? [];
const recentOrders = dashboard?.recentOrders ?? [];
const monthlySales = dashboard?.monthlySales ?? [];

    const customerMap = useMemo(
        () =>
        new Map(customers.map((customer) => [String(customer.id), customer])),
        [customers]
    );

   

    const recentCustomers = useMemo(
        () =>
        [...customers]
            .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            )
            .slice(0, 5),
        [customers]
    );

    const recentNotifications = useMemo(
        () =>
        [...notifications]
            .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            )
            .slice(0, 5),
        [notifications]
    );

       const totalRevenue = stats.totalSales;

const maxSales = Math.max(
  ...monthlySales.map((item) => item.totalSales),
  1
);

    const lowStockItems = inventory.filter(
        (item) =>
        Number(item.quantity ?? 0) <= Number(item.lowStockLimit ?? 5)
    );

    const pendingReturns = returns.filter((item) =>
        ["requested", "approved", "received"].includes(item.status?.toLowerCase())
    );

    const unreadNotifications = notifications.filter((item) => !item.isRead).length;
    const totalStockUnits = inventory.reduce(
        (sum, item) => sum + Number(item.quantity ?? 0),
        0
    );

    const orderStatuses = [
        { label: "Pending", icon: Clock3, color: "text-yellow-600", bg: "bg-yellow-50" },
        { label: "Confirmed", icon: CheckCircle2, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Processing", icon: Package, color: "text-purple-600", bg: "bg-purple-50" },
        { label: "Shipped", icon: Truck, color: "text-indigo-600", bg: "bg-indigo-50" },
        { label: "Delivered", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
        { label: "Cancelled", icon: AlertCircle, color: "text-red-600", bg: "bg-red-50" },
    ];

    if (loading) {
        return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
            <RefreshCw size={30} className="animate-spin text-[#A66D70]" />
            <p className="text-sm text-[#85838A]">Loading dashboard data...</p>
        </div>
        );
    }

    if (error && !dashboard) {
        return (
        <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-red-50 text-red-500">
            <AlertCircle size={30} />
            </div>
            <h2 className="mt-5 text-xl font-semibold text-[#202020] dark:text-white">
            Dashboard Data Unavailable
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#85838A]">{error}</p>
            <button
            type="button"
            onClick={() => setRefreshKey((value) => value + 1)}
            className="mt-7 flex items-center gap-2 bg-[#202020] px-5 py-3 text-sm font-medium text-white hover:bg-[#A66D70]"
            >
            <RefreshCw size={16} /> Try Again
            </button>
        </div>
        );
    }

    const statCards = [
        {
        title: "Total Orders",
        value: availability.stats
            ? Number(stats.totalOrders ?? 0).toLocaleString()
            : availability.orders
            ? orders.length.toLocaleString()
            : "Unavailable",
        icon: ShoppingBag,
        note: "Orders returned by backend",
        },
        {
        title: "Total Customers",
        value: availability.stats
            ? Number(stats.totalCustomers ?? 0).toLocaleString()
            : availability.users
            ? customers.length.toLocaleString()
            : "Unavailable",
        icon: Users,
        note: "Customer accounts",
        },
        {
        title: "Total Products",
        value: availability.stats
            ? Number(stats.totalProducts ?? 0).toLocaleString()
            : availability.products
            ? products.length.toLocaleString()
            : "Unavailable",
        icon: Package,
        note: "Products returned by backend",
        },
        {
  title: "Total Revenue",
  value: availability.stats
    ? formatCurrency(totalRevenue)
    : "Unavailable",
  icon: Wallet,
  highlight: true,
  note: "Total sales reported by backend",
},
    ];

    return (
        <div className="mx-auto w-full max-w-[1600px] space-y-7">
        {/* HEADER */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A66D70]">
                KISZARA / Overview
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-[#202020] dark:text-white sm:text-3xl">
                {getGreeting()}, Admin
            </h1>
            <p className="mt-2 text-sm text-[#85838A] dark:text-[#A3A3A3]">
                Here's what's happening with your store today.
            </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#E8E3DE] bg-white px-4 py-3 text-sm text-[#6F6B70] dark:border-[#383838] dark:bg-[#262626] dark:text-[#B5B5B5]">
                <CalendarDays size={16} />
                <span>{formatDate(new Date().toISOString())}</span>
            </div>
            <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#202020] px-5 py-3 text-xs font-semibold text-white hover:bg-[#A66D70] disabled:cursor-not-allowed disabled:opacity-60"
            >
                <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
                {refreshing ? "Refreshing..." : "Refresh Data"}
            </button>
            </div>
        </section>

        {/* API ERROR DETAILS */}
        {apiErrors.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <div className="mb-2 flex items-center gap-2 font-semibold">
                <AlertCircle size={17} />
                Some dashboard APIs could not be loaded
            </div>
            <ul className="list-inside list-disc space-y-1">
                {apiErrors.map((message) => <li key={message}>{message}</li>)}
            </ul>
            </div>
        )}

        {/* MAIN STATISTICS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {statCards.map((stat) => (
            <MetricCard key={stat.title} {...stat} />
            ))}
        </section>

        {/* SECONDARY COUNTS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
            {
                title: "Categories",
                value: availability.categories ? categories.length.toLocaleString() : "Unavailable",
                icon: Layers3,
            },
            {
                title: "Stock Units",
                value: availability.inventory ? totalStockUnits.toLocaleString() : "Unavailable",
                icon: Boxes,
            },
            {
                title: "Low Stock Items",
                value: availability.inventory ? lowStockItems.length.toLocaleString() : "Unavailable",
                icon: Package,
            },
            {
                title: "Pending Returns",
                value: availability.returns ? pendingReturns.length.toLocaleString() : "Unavailable",
                icon: RotateCcw,
            },
            ].map((item) => {
            const Icon = item.icon;
            return (
                <div
                key={item.title}
                className="flex items-center justify-between rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626]"
                >
                <div>
                    <p className="text-xs text-[#85838A] dark:text-[#A3A3A3]">{item.title}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-[#202020] dark:text-white">
                    {item.value}
                    </h3>
                </div>
                <Icon className="text-[#A66D70]" size={25} />
                </div>
            );
            })}
        </section>

        {/* SALES + ORDER STATUS */}
        <section className="grid grid-cols-1 gap-5 2xl:grid-cols-5">
            <div className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626] sm:p-7 2xl:col-span-3">
           <SectionTitle
  title="Sales Overview"
  subtitle="Monthly sales reported by backend"
 />
            <div className="mt-7">
                <p className="text-xs text-[#85838A] dark:text-[#A3A3A3]">Total Revenue</p>
                <h3 className="mt-1 text-2xl font-semibold text-[#202020] dark:text-white">
                {availability.stats ? formatCurrency(totalRevenue) : "Unavailable"}
                </h3>
                {availability.stats ? (
                <div className="mt-8 flex h-[230px] items-end justify-between gap-3 rounded-xl bg-[#FAF8F5] px-3 pb-3 pt-5 dark:bg-[#202020] sm:gap-5 sm:px-6">
                    {monthlySales.map((item) => {
  const height =
    item.totalSales === 0
      ? 2
      : Math.max((item.totalSales / maxSales) * 100, 5);

  const monthLabel = new Date(
    new Date().getFullYear(),
    item.month - 1,
    1
  ).toLocaleDateString("en-US", {
    month: "short",
  });

  return (
    <div
      key={item.month}
      className="flex h-full flex-1 flex-col items-center justify-end gap-3"
    >
      <div className="flex h-full w-full max-w-12 items-end overflow-hidden rounded-t-lg bg-[#EAE6E5] dark:bg-[#383838]">
        <div
          style={{ height: `${height}%` }}
          title={formatCurrency(item.totalSales)}
          className="w-full rounded-t-lg bg-[#A66D70] transition-all duration-500"
        />
      </div>

      <span className="text-[10px] text-[#85838A] dark:text-[#A3A3A3] sm:text-xs">
        {monthLabel}
      </span>
    </div>
  );
})}
                </div>
                ) : (
                <p className="mt-8 rounded-xl bg-[#FAF8F5] p-8 text-center text-sm text-[#85838A] dark:bg-[#202020]">
                    Sales data unavailable.
                </p>
                )}
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs text-[#85838A] dark:text-[#A3A3A3]">
                <span className="size-2.5 rounded-full bg-[#A66D70]" />
                Cancelled orders excluded
            </div>
            </div>

            <div className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626] sm:p-7 2xl:col-span-2">
            <SectionTitle title="Order Status" subtitle="Current order distribution" />
            {availability.orders ? (
                <>
                <div className="mt-7 space-y-5">
                    {orderStatuses.map((item) => {
                    const Icon = item.icon;
                    const count = orders.filter(
                        (order) => order.status?.toLowerCase() === item.label.toLowerCase()
                    ).length;
                    const percentage = orders.length > 0 ? (count / orders.length) * 100 : 0;
                    return (
                        <div key={item.label}>
                        <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                            <div className={`rounded-lg p-2 ${item.bg} ${item.color}`}>
                                <Icon size={15} />
                            </div>
                            <span className="text-sm text-[#202020] dark:text-white">{item.label}</span>
                            </div>
                            <span className="text-sm font-semibold text-[#202020] dark:text-white">{count}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-[#F1EEEA] dark:bg-[#383838]">
                            <div
                            className="h-full rounded-full bg-[#A66D70] transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                            />
                        </div>
                        </div>
                    );
                    })}
                </div>
                <div className="mt-7 flex items-center justify-between border-t border-[#E8E3DE] pt-5 dark:border-[#383838]">
                    <span className="text-sm text-[#85838A] dark:text-[#A3A3A3]">All fetched orders</span>
                    <span className="text-lg font-semibold text-[#202020] dark:text-white">{orders.length}</span>
                </div>
                </>
            ) : (
                <p className="mt-7 text-sm text-[#85838A]">Order data unavailable.</p>
            )}
            </div>
        </section>

        {/* RECENT ORDERS + CUSTOMERS */}
        <section className="grid grid-cols-1 gap-5 2xl:grid-cols-3">
            <div className="overflow-hidden rounded-2xl border border-[#E8E3DE] bg-white dark:border-[#383838] dark:bg-[#262626] 2xl:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E3DE] p-5 dark:border-[#383838] sm:p-6">
                <SectionTitle title="Recent Orders" subtitle="Latest orders returned by backend" />
                <Link to="/admin/orders" className="flex items-center gap-2 text-xs font-semibold text-[#A66D70] hover:underline">
                View All <ArrowRight size={14} />
                </Link>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                <thead className="bg-[#FAF8F5] dark:bg-[#202020]">
                    <tr className="text-[11px] font-semibold uppercase tracking-wide text-[#85838A] dark:text-[#A3A3A3]">
                    <th className="px-5 py-4">Order</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {recentOrders.length > 0 ? recentOrders.map((order) => {
                    const customer = customerMap.get(String(order.userId));
                    return (
                        <tr key={order.id} className="border-t border-[#E8E3DE] text-sm dark:border-[#383838]">
                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#202020] dark:text-white">
                            {order.orderNumber || `#${order.id}`}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-[#6F6B70] dark:text-[#B5B5B5]">
                            {customer?.fullName || `Customer #${order.userId}`}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-xs text-[#85838A] dark:text-[#A3A3A3]">
                            {formatDate(order.createdAt)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-medium text-[#202020] dark:text-white">
                            {formatCurrency(order.finalAmount)}
                        </td>
                        <td className="px-5 py-4">
                            <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-semibold capitalize ${getStatusStyle(order.status)}`}>
                            {order.status}
                            </span>
                        </td>
                        </tr>
                    );
                    }) : (
                    <tr><td colSpan={5} className="px-5 py-10 text-center text-sm text-[#85838A]">
                        {availability.stats ? "No orders found." : "Order data unavailable."}
                    </td></tr>
                    )}
                </tbody>
                </table>
            </div>
            </div>

            <div className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626] sm:p-6">
            <div className="flex items-center justify-between">
                <SectionTitle title="Recent Customers" subtitle="Latest registered customer accounts" />
                <Users size={19} className="text-[#A66D70]" />
            </div>
            <div className="mt-6 space-y-5">
                {recentCustomers.length > 0 ? recentCustomers.map((customer) => {
                const active = customer.status?.toLowerCase() === "active" || customer.isActive === true;
                return (
                    <div key={customer.id} className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F4EEED] text-[#A66D70] dark:bg-[#3B3032]">
                        <UserRound size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#202020] dark:text-white">{customer.fullName}</p>
                        <p className="mt-1 truncate text-xs text-[#85838A] dark:text-[#A3A3A3]">{customer.email}</p>
                    </div>
                    <span className={`rounded-full px-2 py-1 text-[10px] font-medium ${getStatusStyle(customer.status || (active ? "active" : "pending"))}`}>
                        {customer.status || (active ? "active" : "unknown")}
                    </span>
                    </div>
                );
                }) : (
                <p className="py-8 text-center text-sm text-[#85838A]">
                    {availability.users ? "No customers found." : "Customer data unavailable."}
                </p>
                )}
            </div>
            <Link to="/admin/customers" className="mt-7 flex items-center justify-center gap-2 border-t border-[#E8E3DE] pt-5 text-xs font-semibold text-[#A66D70] hover:underline dark:border-[#383838]">
                View All Customers <ArrowUpRight size={14} />
            </Link>
            </div>
        </section>

        {/* PRODUCT + CATEGORY OVERVIEW */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <div className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
            <div className="flex items-center justify-between">
                <SectionTitle title="Recent Products" subtitle="Latest products in the catalogue" />
                <Package className="text-[#A66D70]" size={20} />
            </div>
            <div className="mt-5 divide-y divide-[#E8E3DE] dark:divide-[#383838]">
                {products.slice(0, 5).map((product) => (
                <div key={product.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#202020] dark:text-white">{product.name}</p>
                    <p className="mt-1 text-xs text-[#85838A]">{product.sku || `Product #${product.id}`}</p>
                    </div>
                    <div className="text-right">
                    <p className="text-sm font-semibold text-[#202020] dark:text-white">
                        {formatCurrency(product.salePrice ?? product.price)}
                    </p>
                    <span className={`text-[10px] capitalize ${getStatusStyle(product.status)}`}>{product.status || "unknown"}</span>
                    </div>
                </div>
                ))}
                {products.length === 0 && (
                <p className="py-8 text-center text-sm text-[#85838A]">
                    {availability.products ? "No products found." : "Product data unavailable."}
                </p>
                )}
            </div>
            </div>

            <div className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
            <div className="flex items-center justify-between">
                <SectionTitle title="Categories" subtitle="Categories returned by backend" />
                <Layers3 className="text-[#A66D70]" size={20} />
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {categories.slice(0, 8).map((category) => (
                <div key={category.id} className="flex items-center justify-between rounded-xl bg-[#FAF8F5] p-3 dark:bg-[#202020]">
                    <span className="truncate text-sm font-medium text-[#202020] dark:text-white">{category.name}</span>
                    <span className={`ml-2 rounded-full px-2 py-1 text-[10px] ${category.isActive === false ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}`}>
                    {category.isActive === false ? "Inactive" : "Active"}
                    </span>
                </div>
                ))}
                {categories.length === 0 && (
                <p className="col-span-full py-8 text-center text-sm text-[#85838A]">
                    {availability.categories ? "No categories found." : "Category data unavailable."}
                </p>
                )}
            </div>
            </div>
        </section>

        {/* INVENTORY + RETURNS */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <div className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
            <div className="flex items-center justify-between">
                <SectionTitle title="Low Stock Alerts" subtitle="Inventory at or below its configured low-stock limit" />
                <Boxes className="text-[#A66D70]" size={20} />
            </div>
            <div className="mt-5 space-y-3">
                {lowStockItems.slice(0, 6).map((item) => {
                const product = products.find((entry) => String(entry.id) === String(item.productId));
                return (
                    <div key={item.id} className="flex items-center justify-between rounded-xl bg-[#FAF8F5] p-3 dark:bg-[#202020]">
                    <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#202020] dark:text-white">
                        {product?.name || `Product #${item.productId}`}
                        </p>
                        <p className="mt-1 text-xs text-[#85838A]">
                        Low-stock limit: {item.lowStockLimit ?? 5}
                        </p>
                    </div>
                    <span className="ml-3 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                        {item.quantity} left
                    </span>
                    </div>
                );
                })}
                {lowStockItems.length === 0 && (
                <p className="py-8 text-center text-sm text-[#85838A]">
                    {!availability.inventory ? "Inventory data unavailable." : "No low-stock items found."}
                </p>
                )}
            </div>
            </div>

            <div className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
            <div className="flex items-center justify-between">
                <SectionTitle title="Recent Return Requests" subtitle="Latest customer return requests" />
                <RotateCcw className="text-[#A66D70]" size={20} />
            </div>
            <div className="mt-5 space-y-3">
                {[...returns]
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .slice(0, 5)
                .map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF8F5] p-3 dark:bg-[#202020]">
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#202020] dark:text-white">Return #{item.id} · Order #{item.orderId}</p>
                        <p className="mt-1 truncate text-xs text-[#85838A]">{item.reason}</p>
                        <p className="mt-1 text-[10px] text-[#85838A]">{formatDate(item.createdAt)}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] capitalize ${getStatusStyle(item.status)}`}>
                        {item.status}
                    </span>
                    </div>
                ))}
                {returns.length === 0 && (
                <p className="py-8 text-center text-sm text-[#85838A]">
                    {availability.returns ? "No return requests found." : "Return data unavailable."}
                </p>
                )}
            </div>
            </div>
        </section>

        {/* ADMIN NOTIFICATIONS */}
        <section className="rounded-2xl border border-[#E8E3DE] bg-white p-5 dark:border-[#383838] dark:bg-[#262626] sm:p-6">
            <div className="flex items-center justify-between">
            <SectionTitle title="Notifications" subtitle="Latest notifications returned by the notifications endpoint" />
            <div className="flex items-center gap-2 text-xs font-medium text-[#A66D70]">
                <Bell size={17} />
                {availability.notifications ? `${unreadNotifications} unread` : "Unavailable"}
            </div>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {recentNotifications.map((notification) => (
                <div key={notification.id} className="flex gap-3 rounded-xl bg-[#FAF8F5] p-4 dark:bg-[#202020]">
                <div className="mt-1 size-2 shrink-0 rounded-full bg-[#A66D70]" />
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#202020] dark:text-white">{notification.title}</p>
                    <span className="text-[10px] text-[#85838A]">{formatDate(notification.createdAt)}</span>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#6F6B70] dark:text-[#B5B5B5]">{notification.message}</p>
                    <p className="mt-2 text-[10px] capitalize text-[#A66D70]">
                    {notification.type || "general"} · {notification.isRead ? "Read" : "Unread"}
                    </p>
                </div>
                </div>
            ))}
            {notifications.length === 0 && (
                <p className="col-span-full py-8 text-center text-sm text-[#85838A]">
                {availability.notifications ? "No notifications found." : "Notification data unavailable."}
                </p>
            )}
            </div>
        </section>

        {/* FOOTER */}
        <section className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E3DE] pt-5 dark:border-[#383838]">
            <p className="text-xs text-[#85838A] dark:text-[#A3A3A3]">KISZARA Admin Dashboard</p>
            <p className="text-xs text-[#85838A] dark:text-[#A3A3A3]">
            Dashboard information is loaded from the backend endpoints.
            </p>
        </section>
        </div>
    );
    }

    export default AdminDashboard;  