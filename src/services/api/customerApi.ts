import { baseApi } from "./baseApi";

export interface Customer {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  role: "customer" | "admin" | "supplier";
  status: "active" | "blocked";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CustomersResponse {
  success: boolean;
  message: string;
  data: Customer[];
}

export const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCustomers: builder.query<CustomersResponse, void>({
      query: () => "/users",
      providesTags: ["Customer"],
    }),
  }),
});

export const { useGetCustomersQuery } = customerApi;