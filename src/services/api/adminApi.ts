import { baseApi } from "./baseApi";
import type { AuthUser } from "../../types/auth.types";

export interface AdminDashboardResponse {
  success: boolean;
  message: string;
  data: {
    statistics: {
      totalUsers: number;
      totalProducts: number;
      totalOrders: number;
      totalCustomers: number;
      totalSuppliers: number;
      totalSales: number;
    };
    orderStatistics: {
      pending: number;
      delivered: number;
      cancelled: number;
    };
    recentOrders: unknown[];
    monthlySales: unknown[];
  };
}

export interface AdminProfileResponse {
  success: boolean;
  message: string;
  data: AuthUser;
}

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminDashboard: builder.query<AdminDashboardResponse, void>({
      query: () => "/admin/dashboard",
      providesTags: ["Admin"],
    }),

    getAdminProfile: builder.query<AdminProfileResponse, number>({
      query: (id) => `/admin/users/${id}`,
      providesTags: ["Admin"],
    }),
  }),
});

export const {
  useGetAdminDashboardQuery,
  useGetAdminProfileQuery,
} = adminApi;