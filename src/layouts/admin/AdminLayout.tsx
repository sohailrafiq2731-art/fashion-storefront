import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode, FormEvent } from "react";

import {
  Bell,
  ChartNoAxesCombined,
  ChevronDown,
  Eye,
  EyeOff,
  FilePenLine,
  LayoutDashboard,
  LogOut,
  Moon,
  MoreHorizontal,
  Package,
  Plus,
  RefreshCcw,
  Search,
  Settings,
  Shapes,
  ShieldCheck,
  ShoppingCart,
  Star,
  Sun,
  TicketPercent,
  Users,
  Warehouse,
  X,
  UserRound,
  LockKeyhole,
  Mail,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  useGetNotificationsQuery,
  useUpdateNotificationMutation,
} from "../../services/api/notificationApi";

import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { logout } from "../../store/slices/authSlice";
import { baseApi } from "../../services/api/baseApi";
import { useGetAdminProfileQuery } from "../../services/api/adminApi";

// --------------------------------------------------
// ADMIN NAVIGATION
// --------------------------------------------------

interface AdminNavItemProps {
  to: string;
  icon: ReactNode;
  children: ReactNode;
}

const adminPages = [
  { name: "Dashboard", path: "/admin/dashboard" },
  { name: "Products", path: "/admin/products" },
  { name: "Categories", path: "/admin/categories" },
  { name: "Inventory", path: "/admin/inventory" },
  { name: "Orders", path: "/admin/orders" },
  { name: "Customers", path: "/admin/customers" },
  { name: "Returns & Refunds", path: "/admin/returns" },
  { name: "Store Content", path: "/admin/store-content" },
];

const adminNavigation = [
  {
    title: "Overview",
    items: [
      {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Catalog",
    items: [
      {
        name: "Products",
        path: "/admin/products",
        icon: Package,
      },
      {
        name: "Categories",
        path: "/admin/categories",
        icon: Shapes,
      },
      {
        name: "Inventory",
        path: "/admin/inventory",
        icon: Warehouse,
      },
    ],
  },
  {
    title: "Sales",
    items: [
      {
        name: "Orders",
        path: "/admin/orders",
        icon: ShoppingCart,
      },
      {
        name: "Customers",
        path: "/admin/customers",
        icon: Users,
      },
      {
        name: "Returns & Refunds",
        path: "/admin/returns",
        icon: RefreshCcw,
      },
    ],
  },
  {
    title: "Store Management",
    items: [
      {
        name: "Store Content",
        path: "/admin/store-content",
        icon: FilePenLine,
      },
    ],
  },
];

const mobileMoreLinks = [
  {
    name: "Categories",
    path: "/admin/categories",
    icon: Shapes,
  },
  {
    name: "Inventory",
    path: "/admin/inventory",
    icon: Warehouse,
  },
  {
    name: "Customers",
    path: "/admin/customers",
    icon: Users,
  },
  {
    name: "Returns",
    path: "/admin/returns",
    icon: RefreshCcw,
  },
  {
    name: "Store Content",
    path: "/admin/store-content",
    icon: FilePenLine,
  },
];

const pageTitles: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/products": "Products",
  "/admin/categories": "Categories",
  "/admin/inventory": "Inventory",
  "/admin/orders": "Orders",
  "/admin/customers": "Customers",
  "/admin/returns": "Returns & Refunds",
  "/admin/store-content": "Store Content",
};

// --------------------------------------------------
// DESKTOP NAV ITEM
// --------------------------------------------------

function AdminNavItem({
  to,
  icon,
  children,
}: AdminNavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-xl px-4 py-3.5 transition-all ${
          isActive
            ? "bg-[#202020] text-white shadow-sm dark:bg-[#A66D70]"
            : "text-[#6F6B70] hover:bg-[#F0EAE7] hover:text-[#A66D70] dark:text-[#B5B5B5] dark:hover:bg-[#333333] dark:hover:text-[#D99A9D]"
        }`
      }
    >
      {icon}
      <span className="flex-1 text-[13px] font-medium">
        {children}
      </span>
    </NavLink>
  );
}

// --------------------------------------------------
// MOBILE NAV ITEM
// --------------------------------------------------

function MobileNavItem({
  to,
  icon,
  children,
}: AdminNavItemProps) {
  return (
    <NavLink
      to={to}
      aria-label={
        typeof children === "string" ? children : undefined
      }
      className={({ isActive }) =>
        `flex min-w-0 flex-col items-center gap-1 rounded-xl px-2 py-2 transition-colors ${
          isActive
            ? "text-[#A66D70]"
            : "text-[#85838A] hover:text-[#A66D70] dark:text-[#B5B5B5] dark:hover:text-[#D99A9D]"
        }`
      }
    >
      {icon}
      <span className="text-[9px] font-medium">
        {children}
      </span>
    </NavLink>
  );
}

// --------------------------------------------------
// ADMIN LAYOUT
// --------------------------------------------------

function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const user = useAppSelector(
    (state) => state.auth.user
  );

  // Notifications
  const {
    data: notificationsResponse,
    isLoading: notificationsLoading,
    isError: notificationsError,
  } = useGetNotificationsQuery(undefined, {
    skip: !user?.id,
  });

  const [updateNotification] =
    useUpdateNotificationMutation();

  const notifications = (notificationsResponse?.data ?? [])
    .filter(
      (notification) => notification.userId === user?.id
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  // Admin Profile
  const { data: profileResponse } =
    useGetAdminProfileQuery(user?.id ?? 0, {
      skip: !user?.id,
    });

  const profile = profileResponse?.data ?? user;

  const displayName = profile?.fullName || "Administrator";

  const displayRole = profile?.role
    ? profile.role.charAt(0).toUpperCase() +
      profile.role.slice(1)
    : "Super Admin";

  const avatarLetter = displayName.charAt(0).toUpperCase();

  // UI States
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [moreOpen, setMoreOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] =
    useState(false);

  const [notificationsOpen, setNotificationsOpen] =
    useState(false);

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszara-theme") === "dark"
  );

  // Profile form states
  const [fullName, setFullName] = useState(
    profile?.fullName ?? ""
  );

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [profileMessage, setProfileMessage] = useState("");

  const [profileMessageType, setProfileMessageType] =
    useState<"success" | "error">("error");

  // Current page
  const currentPage =
    pageTitles[location.pathname] ??
    adminPages.find((page) =>
      location.pathname.startsWith(`${page.path}/`)
    )?.name ??
    "Admin";

  // Search
  const filteredPages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return adminPages;

    return adminPages.filter((page) =>
      page.name.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Mobile active page
  const morePageActive = mobileMoreLinks.some(
    (item) => item.path === location.pathname
  );

  // Theme
  useEffect(() => {
    localStorage.setItem(
      "kiszara-theme",
      isDark ? "dark" : "light"
    );

    document.documentElement.style.colorScheme =
      isDark ? "dark" : "light";
  }, [isDark]);

  // Update profile form when profile loads
  useEffect(() => {
    setFullName(profile?.fullName ?? "");
  }, [profile?.fullName]);

  // Close menus on navigation
  useEffect(() => {
    setSearchOpen(false);
    setMoreOpen(false);
    setProfileOpen(false);
    setNotificationsOpen(false);
    setProfileModalOpen(false);
  }, [location.pathname]);

  // Escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMoreOpen(false);
        setProfileOpen(false);
        setNotificationsOpen(false);
        setProfileModalOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener(
        "keydown",
        handleEscape
      );
  }, []);

  // Logout
  function handleLogout() {
    dispatch(logout());
    dispatch(baseApi.util.resetApiState());

    setProfileOpen(false);
    setMoreOpen(false);
    setProfileModalOpen(false);

    navigate("/login", { replace: true });
  }

  // Profile form
  function handleProfileSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setProfileMessage("");

    if (!fullName.trim()) {
      setProfileMessageType("error");
      setProfileMessage("Full name is required.");
      return;
    }

    if (!newPassword && !confirmPassword) {
      setProfileMessageType("error");
      setProfileMessage(
        "Enter a new password to change your password."
      );
      return;
    }

    if (newPassword.length < 8) {
      setProfileMessageType("error");
      setProfileMessage(
        "Password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setProfileMessageType("error");
      setProfileMessage(
        "Passwords do not match."
      );
      return;
    }

    // Password/profile update API is not yet connected.
    setProfileMessageType("error");
    setProfileMessage(
      "Profile update API is not connected yet. No changes were saved."
    );
  }

  // Open profile
  function openProfile() {
    setProfileOpen(false);
    setProfileModalOpen(true);
    setProfileMessage("");
    setNewPassword("");
    setConfirmPassword("");
    setFullName(profile?.fullName ?? "");
  }

  return (
    <div
      className={`min-h-dvh transition-colors duration-300 ${
        isDark
          ? "dark bg-[#171717] text-white"
          : "bg-[#F7F6F4] text-[#202020]"
      }`}
    >
      {/* =========================================
          HEADER / NAVBAR
      ========================================= */}

      <header className="sticky top-0 z-50 border-b border-[#E8E3DE] bg-[#FAF8F5]/95 backdrop-blur-xl dark:border-[#383838] dark:bg-[#202020]/95">
        <div className="flex h-[76px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

          {/* BRAND */}
          <Link
            to="/admin/dashboard"
            className="flex shrink-0 items-center gap-3"
            aria-label="KISZARA admin dashboard"
          >
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#202020] text-white">
              <ShieldCheck
                size={21}
                strokeWidth={1.7}
              />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-[0.12em]">
                KISZARA
              </h1>

              <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#A66D70]">
                Store Management
              </p>
            </div>
          </Link>

          {/* WELCOME MESSAGE - LEFT ALIGNED */}
          <div className="hidden min-w-0 flex-1 pl-6 sm:block lg:pl-10">
            <p className="text-[11px] font-medium text-[#85838A] dark:text-[#A3A3A3]">
              WELCOME TO KISZARA ADMIN
            </p>

            <h2 className="mt-0.5 truncate text-sm font-semibold sm:text-base">
              Welcome back, Super Admin
            </h2>
          </div>

          {/* HEADER ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* SEARCH */}
            <div className="relative">
              <button
                type="button"
                aria-label="Search admin pages"
                aria-expanded={searchOpen}
                onClick={() => {
                  setSearchOpen((open) => !open);
                  setProfileOpen(false);
                  setNotificationsOpen(false);
                }}
                className="flex size-10 items-center justify-center rounded-xl border border-[#E8E3DE] bg-white text-[#85838A] transition-all hover:border-[#A66D70] hover:text-[#A66D70] dark:border-[#404040] dark:bg-[#262626] dark:text-[#B5B5B5]"
              >
                <Search size={18} />
              </button>

              {searchOpen && (
                <div className="absolute right-0 top-12 z-[60] w-[min(19rem,calc(100vw-2rem))] rounded-2xl border border-[#E8E3DE] bg-white p-4 shadow-xl dark:border-[#404040] dark:bg-[#262626]">

                  <label
                    htmlFor="admin-page-search"
                    className="mb-2 block text-xs font-semibold text-[#6F6B70] dark:text-[#B5B5B5]"
                  >
                    Search admin pages
                  </label>

                  <input
                    id="admin-page-search"
                    autoFocus
                    type="search"
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(event.target.value)
                    }
                    placeholder="Search pages..."
                    className="w-full rounded-xl border border-[#E8E3DE] bg-white px-3 py-2.5 text-sm text-[#202020] outline-none focus:border-[#A66D70] dark:border-[#444444] dark:bg-[#333333] dark:text-white dark:placeholder:text-[#999999]"
                  />

                  <div className="mt-3 flex max-h-64 flex-col gap-1 overflow-y-auto">

                    {filteredPages.length ? (
                      filteredPages.map((page) => (
                        <Link
                          key={page.path}
                          to={page.path}
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="rounded-lg px-3 py-2 text-sm text-[#6F6B70] transition-colors hover:bg-[#F0EAE7] hover:text-[#A66D70] dark:text-[#B5B5B5] dark:hover:bg-[#333333]"
                        >
                          {page.name}
                        </Link>
                      ))
                    ) : (
                      <p className="px-3 py-2 text-sm text-[#85838A]">
                        No pages found.
                      </p>
                    )}

                  </div>
                </div>
              )}
            </div>

            {/* THEME */}
            <button
              type="button"
              aria-label={
                isDark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              aria-pressed={isDark}
              onClick={() =>
                setIsDark((previous) => !previous)
              }
              className="flex size-10 items-center justify-center rounded-xl border border-[#E8E3DE] bg-white text-[#85838A] transition-all hover:border-[#A66D70] hover:text-[#A66D70] dark:border-[#404040] dark:bg-[#262626] dark:text-white"
            >
              {isDark ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>

            {/* NOTIFICATIONS */}
            <div className="relative">

              <button
                type="button"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => {
                  setNotificationsOpen(
                    (open) => !open
                  );
                  setSearchOpen(false);
                  setProfileOpen(false);
                }}
                className="relative flex size-10 items-center justify-center rounded-xl border border-[#E8E3DE] bg-white text-[#85838A] transition-all hover:border-[#A66D70] hover:text-[#A66D70] dark:border-[#404040] dark:bg-[#262626] dark:text-[#B5B5B5]"
              >
                <Bell size={18} />

                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#A66D70] text-[10px] font-bold text-white">
                    {unreadCount > 9
                      ? "9+"
                      : unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-12 z-[60] w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-[#E8E3DE] bg-white p-4 shadow-xl dark:border-[#404040] dark:bg-[#262626]">

                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold">
                      Notifications
                    </h3>

                    {unreadCount > 0 && (
                      <span className="rounded-full bg-[#F7EEEE] px-2 py-1 text-[10px] font-semibold text-[#A66D70]">
                        {unreadCount} unread
                      </span>
                    )}
                  </div>

                  {notificationsLoading ? (
                    <p className="py-6 text-center text-xs text-[#85838A]">
                      Loading notifications...
                    </p>
                  ) : notificationsError ? (
                    <p className="py-6 text-center text-xs text-red-500">
                      Failed to load notifications.
                    </p>
                  ) : notifications.length === 0 ? (
                    <p className="py-6 text-center text-xs text-[#85838A]">
                      No notifications found.
                    </p>
                  ) : (
                    <div className="flex max-h-80 flex-col gap-2 overflow-y-auto">

                      {notifications.map((notification) => (
                        <button
                          key={notification.id}
                          type="button"
                          disabled={notification.isRead}
                          onClick={() =>
                            updateNotification({
                              id: notification.id,
                              isRead: true,
                            })
                          }
                          className={`rounded-xl border p-3 text-left transition-colors ${
                            notification.isRead
                              ? "border-[#EEE9E5] bg-white dark:border-[#404040] dark:bg-[#262626]"
                              : "border-[#E8D5D5] bg-[#FBF5F5] dark:border-[#604448] dark:bg-[#33292B]"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-semibold">
                              {notification.title}
                            </p>

                            {!notification.isRead && (
                              <span className="mt-1 size-2 shrink-0 rounded-full bg-[#A66D70]" />
                            )}
                          </div>

                          <p className="mt-1 text-xs leading-5 text-[#85838A] dark:text-[#B5B5B5]">
                            {notification.message}
                          </p>

                          <p className="mt-2 text-[10px] text-[#A3A3A3]">
                            {new Date(
                              notification.createdAt
                            ).toLocaleString()}
                          </p>
                        </button>
                      ))}

                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="hidden h-9 w-px bg-[#E8E3DE] dark:bg-[#404040] sm:block" />

            {/* ADMIN PROFILE DROPDOWN */}
            <div className="relative">

              <button
                type="button"
                aria-label="Admin profile menu"
                aria-expanded={profileOpen}
                onClick={() => {
                  setProfileOpen((open) => !open);
                  setSearchOpen(false);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 rounded-xl border border-[#E8E3DE] bg-white p-1.5 pr-2 transition-colors hover:border-[#A66D70] dark:border-[#404040] dark:bg-[#262626] sm:gap-3 sm:pr-3"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-[#A66D70] text-sm font-semibold text-white">
                  {avatarLetter}
                </div>

                <div className="hidden text-left sm:block">
                  <p className="max-w-32 truncate text-xs font-semibold">
                    {displayName}
                  </p>

                  <p className="mt-0.5 text-[10px] text-[#85838A] dark:text-[#A3A3A3]">
                    {displayRole}
                  </p>
                </div>

                <ChevronDown
                  size={15}
                  className={`hidden text-[#85838A] transition-transform dark:text-[#A3A3A3] sm:block ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 z-[60] w-56 rounded-2xl border border-[#E8E3DE] bg-white p-2 shadow-xl dark:border-[#404040] dark:bg-[#262626]">

                  <div className="border-b border-[#EEE9E5] px-3 py-2 dark:border-[#404040]">

                    <p className="truncate text-sm font-semibold">
                      {displayName}
                    </p>

                    <p className="truncate text-xs text-[#85838A] dark:text-[#A3A3A3]">
                      {profile?.email ||
                        "Signed-in administrator"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={openProfile}
                    className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#6F6B70] hover:bg-[#F0EAE7] hover:text-[#A66D70] dark:text-[#B5B5B5] dark:hover:bg-[#333333]"
                  >
                    <UserRound size={16} />
                    Admin Profile
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#A66D70] hover:bg-[#F7EEEE] dark:hover:bg-[#3B3032]"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>

                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE WELCOME */}
        <div className="border-t border-[#E8E3DE] px-5 py-2 sm:hidden dark:border-[#383838]">
          <p className="text-[10px] font-medium text-[#85838A] dark:text-[#A3A3A3]">
            WELCOME TO KISZARA ADMIN
          </p>

          <h2 className="text-sm font-semibold">
            Welcome back, Super Admin
          </h2>
        </div>
      </header>

      {/* =========================================
          SIDEBAR + PAGE CONTENT
      ========================================= */}

      <div className="flex min-h-[calc(100dvh-76px)]">

        {/* SIDEBAR */}
        <aside className="sticky top-[76px] hidden h-[calc(100dvh-76px)] w-[255px] shrink-0 flex-col overflow-hidden border-r border-[#E8E3DE] bg-[#FAF8F5] dark:border-[#383838] dark:bg-[#202020] md:flex">

          <div className="flex min-h-0 flex-1 flex-col px-5 pb-5 pt-8">

            <nav
              aria-label="Admin navigation"
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]"
            >

              {adminNavigation.map((section) => (
                <div
                  key={section.title}
                  className="mb-6"
                >

                  <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A6A1A0] dark:text-[#858585]">
                    {section.title}
                  </p>

                  <div className="flex flex-col gap-1.5">

                    {section.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <AdminNavItem
                          key={item.path}
                          to={item.path}
                          icon={
                            <Icon
                              size={19}
                              strokeWidth={1.8}
                            />
                          }
                        >
                          {item.name}
                        </AdminNavItem>
                      );
                    })}

                  </div>
                </div>
              ))}

            </nav>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1 px-4 py-6 pb-28 sm:px-6 sm:py-8 md:px-7 md:pb-8 lg:px-9 lg:py-9 xl:px-10">

          <div className="mb-6 lg:hidden">
            <h2 className="text-lg font-semibold">
              {currentPage}
            </h2>
          </div>

          <Outlet />
        </main>
      </div>

      {/* =========================================
          ADMIN PROFILE MODAL
      ========================================= */}

      {profileModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setProfileModalOpen(false);
            }
          }}
        >
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-3xl border border-[#E8E3DE] bg-white shadow-2xl dark:border-[#383838] dark:bg-[#202020]">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-[#EEE9E5] px-6 py-5 dark:border-[#383838]">

              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#F7EEEE] text-[#A66D70] dark:bg-[#3B3032]">
                  <UserRound size={21} />
                </div>

                <div>
                  <h2 className="text-base font-bold">
                    Admin Profile
                  </h2>

                  <p className="mt-0.5 text-xs text-[#85838A] dark:text-[#A3A3A3]">
                    Manage your account information
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close profile"
                onClick={() =>
                  setProfileModalOpen(false)
                }
                className="rounded-xl p-2 text-[#85838A] transition-colors hover:bg-[#F0EAE7] hover:text-[#A66D70] dark:hover:bg-[#333333]"
              >
                <X size={19} />
              </button>
            </div>

            {/* PROFILE FORM */}
            <form
              onSubmit={handleProfileSubmit}
              className="space-y-5 p-6"
            >

              {/* PROFILE AVATAR */}
              <div className="flex items-center gap-4">

                <div className="flex size-16 items-center justify-center rounded-2xl bg-[#A66D70] text-2xl font-bold text-white">
                  {avatarLetter}
                </div>

                <div>
                  <h3 className="text-sm font-semibold">
                    {displayName}
                  </h3>

                  <p className="mt-1 text-xs text-[#85838A] dark:text-[#A3A3A3]">
                    {displayRole}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#EAF5ED] px-2.5 py-1 text-[10px] font-semibold text-[#43845A]">
                    <ShieldCheck size={12} />
                    Administrator Account
                  </span>
                </div>
              </div>

              {/* FULL NAME */}
              <div>
                <label
                  htmlFor="admin-full-name"
                  className="mb-2 block text-xs font-semibold text-[#6F6B70] dark:text-[#B5B5B5]"
                >
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]"
                  />

                  <input
                    id="admin-full-name"
                    type="text"
                    value={fullName}
                    onChange={(event) =>
                      setFullName(event.target.value)
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#E8E3DE] bg-[#FAF8F5] py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-[#A66D70] dark:border-[#404040] dark:bg-[#292929] dark:text-white"
                  />
                </div>
              </div>

              {/* EMAIL - READ ONLY */}
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-xs font-semibold text-[#6F6B70] dark:text-[#B5B5B5]"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]"
                  />

                  <input
                    id="admin-email"
                    type="email"
                    value={profile?.email ?? ""}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-[#E8E3DE] bg-[#F0EAE7] py-3 pl-10 pr-4 text-sm text-[#85838A] outline-none dark:border-[#404040] dark:bg-[#333333] dark:text-[#A3A3A3]"
                  />
                </div>

                <p className="mt-1.5 text-[10px] text-[#A3A3A3]">
                  Email address cannot be changed.
                </p>
              </div>

              {/* PASSWORD DIVIDER */}
              <div className="border-t border-[#EEE9E5] pt-4 dark:border-[#383838]">

                <div className="mb-4 flex items-center gap-2">
                  <LockKeyhole
                    size={17}
                    className="text-[#A66D70]"
                  />

                  <h3 className="text-sm font-semibold">
                    Change Password
                  </h3>
                </div>

                {/* NEW PASSWORD */}
                <div className="mb-4">
                  <label
                    htmlFor="admin-new-password"
                    className="mb-2 block text-xs font-semibold text-[#6F6B70] dark:text-[#B5B5B5]"
                  >
                    New Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]"
                    />

                    <input
                      id="admin-new-password"
                      type={
                        showNewPassword
                          ? "text"
                          : "password"
                      }
                      value={newPassword}
                      onChange={(event) =>
                        setNewPassword(event.target.value)
                      }
                      placeholder="Enter new password"
                      autoComplete="new-password"
                      className="w-full rounded-xl border border-[#E8E3DE] bg-[#FAF8F5] py-3 pl-10 pr-12 text-sm outline-none transition-colors focus:border-[#A66D70] dark:border-[#404040] dark:bg-[#292929] dark:text-white"
                    />

                    <button
                      type="button"
                      aria-label={
                        showNewPassword
                          ? "Hide new password"
                          : "Show new password"
                      }
                      onClick={() =>
                        setShowNewPassword(
                          (previous) => !previous
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#85838A] hover:text-[#A66D70]"
                    >
                      {showNewPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <label
                    htmlFor="admin-confirm-password"
                    className="mb-2 block text-xs font-semibold text-[#6F6B70] dark:text-[#B5B5B5]"
                  >
                    Confirm New Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]"
                    />

                    <input
                      id="admin-confirm-password"
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(
                          event.target.value
                        )
                      }
                      placeholder="Confirm new password"
                      autoComplete="new-password"
                      className="w-full rounded-xl border border-[#E8E3DE] bg-[#FAF8F5] py-3 pl-10 pr-12 text-sm outline-none transition-colors focus:border-[#A66D70] dark:border-[#404040] dark:bg-[#292929] dark:text-white"
                    />

                    <button
                      type="button"
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      onClick={() =>
                        setShowConfirmPassword(
                          (previous) => !previous
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#85838A] hover:text-[#A66D70]"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  <p className="mt-1.5 text-[10px] text-[#A3A3A3]">
                    Password must contain at least 8 characters.
                  </p>
                </div>
              </div>

              {/* MESSAGE */}
              {profileMessage && (
                <div
                  className={`flex items-start gap-2 rounded-xl p-3 text-xs ${
                    profileMessageType === "success"
                      ? "bg-[#EAF5ED] text-[#43845A]"
                      : "bg-[#FBF0F0] text-[#A66D70]"
                  }`}
                >
                  <AlertCircle
                    size={16}
                    className="shrink-0"
                  />

                  <p>{profileMessage}</p>
                </div>
              )}

              {/* ACTIONS */}
              <div className="flex gap-3 pt-2">

                <button
                  type="button"
                  onClick={() =>
                    setProfileModalOpen(false)
                  }
                  className="flex-1 rounded-xl border border-[#E8E3DE] px-4 py-3 text-sm font-semibold text-[#6F6B70] transition-colors hover:bg-[#F0EAE7] dark:border-[#404040] dark:text-[#B5B5B5] dark:hover:bg-[#333333]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#A66D70] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8F595D]"
                >
                  <Save size={16} />
                  Save Changes
                </button>

              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================
          MOBILE MORE MENU
      ========================================= */}

      {moreOpen && (
        <div className="fixed bottom-[76px] left-3 right-3 z-[60] max-h-[75dvh] overflow-y-auto overscroll-contain rounded-2xl border border-[#E8E3DE] bg-[#FAF8F5] p-4 shadow-2xl dark:border-[#383838] dark:bg-[#202020]">

          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold">
              Admin Menu
            </h3>

            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              aria-label="Close menu"
              className="rounded-lg p-2 text-[#85838A] hover:bg-[#F0EAE7] dark:hover:bg-[#333333]"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">

            {mobileMoreLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMoreOpen(false)}
                  className={({ isActive }) =>
                    `flex flex-col items-center gap-2 rounded-xl p-3 text-center transition-colors ${
                      isActive
                        ? "bg-[#F0EAE7] text-[#A66D70] dark:bg-[#333333]"
                        : "text-[#85838A] hover:bg-[#F0EAE7] dark:text-[#B5B5B5] dark:hover:bg-[#333333]"
                    }`
                  }
                >
                  <Icon
                    size={21}
                    strokeWidth={1.8}
                  />

                  <span className="text-[10px] font-medium">
                    {item.name}
                  </span>
                </NavLink>
              );
            })}

          </div>

          <button
            type="button"
            onClick={() => {
              setMoreOpen(false);
              openProfile();
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E8E3DE] px-4 py-3 text-sm font-medium text-[#6F6B70] dark:border-[#383838] dark:text-[#B5B5B5]"
          >
            <UserRound size={17} />
            Admin Profile
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E8E3DE] px-4 py-3 text-sm font-medium text-[#A66D70] dark:border-[#383838]"
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>
      )}

      {/* =========================================
          MOBILE BOTTOM NAVIGATION
      ========================================= */}

      <nav
        aria-label="Mobile admin navigation"
        className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-[#E8E3DE] bg-[#FAF8F5]/95 px-1 py-2 backdrop-blur-xl dark:border-[#383838] dark:bg-[#202020]/95 md:hidden"
      >

        <MobileNavItem
          to="/admin/dashboard"
          icon={<LayoutDashboard size={19} />}
        >
          Home
        </MobileNavItem>

        <MobileNavItem
          to="/admin/products"
          icon={<Package size={19} />}
        >
          Products
        </MobileNavItem>

        <MobileNavItem
          to="/admin/orders"
          icon={<ShoppingCart size={19} />}
        >
          Orders
        </MobileNavItem>

        <MobileNavItem
          to="/admin/products/add"
          icon={<Plus size={19} />}
        >
          Add
        </MobileNavItem>

        <button
          type="button"
          onClick={() =>
            setMoreOpen((previous) => !previous)
          }
          aria-label="More admin pages"
          aria-expanded={moreOpen}
          className={`flex min-w-0 flex-col items-center gap-1 rounded-xl px-2 py-2 transition-colors ${
            moreOpen || morePageActive
              ? "text-[#A66D70]"
              : "text-[#85838A] dark:text-[#B5B5B5]"
          }`}
        >
          {moreOpen ? (
            <X size={19} />
          ) : (
            <MoreHorizontal size={19} />
          )}

          <span className="text-[9px] font-medium">
            More
          </span>
        </button>

      </nav>
    </div>
  );
}

export default AdminLayout;