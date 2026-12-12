import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,

    prepareHeaders: (headers) => {
  const token = localStorage.getItem("kiszara-token");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  headers.set("Accept", "application/json");
  headers.set("ngrok-skip-browser-warning", "true");

  return headers;
},
  }),

  tagTypes: [
    "Auth",
    "Admin",
    "Product",
    "Category",
    "Brand",
    "Collection",
    "Variant",
    "Inventory",
    "Review",
    "Cart",
    "CartItem",
    "Wishlist",
    "Coupon",
    "Order",
    "Return",
    "Payment",
    "Shipping",
    "Customer",
    "User",
    "Address",
    "Notification",
  ],

  endpoints: () => ({}),
});