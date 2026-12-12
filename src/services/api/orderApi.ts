import { baseApi } from "./baseApi";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Order {
  id: number;
  userId: number;
  addressId: number | null;
  couponId: number | null;
  orderNumber: string;
  totalAmount: number | string;
  discountAmount: number | string;
  finalAmount: number | string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OrderRequest {
  userId: number;
  addressId?: number | null;
  couponId?: number | null;
  orderNumber?: string;
  totalAmount: number;
  discountAmount?: number;
  finalAmount: number;
  status?: OrderStatus;
}

interface OrdersResponse {
  success: boolean;
  message: string;
  data: Order[];
}

interface OrderResponse {
  success: boolean;
  message: string;
  data: Order;
}

export const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query<OrdersResponse, void>({
      query: () => "/orders",
      providesTags: ["Order"],
    }),

    getOrderById: builder.query<OrderResponse, number>({
      query: (id) => `/orders/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "Order", id },
      ],
    }),

    createOrder: builder.mutation<OrderResponse, OrderRequest>({
      query: (body) => ({
        url: "/orders",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Order"],
    }),

    updateOrder: builder.mutation<
      OrderResponse,
      { id: number; body: Partial<OrderRequest> }
    >({
      query: ({ id, body }) => ({
        url: `/orders/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Order"],
    }),

    deleteOrder: builder.mutation<
      { success: boolean; message: string },
      number
    >({
      query: (id) => ({
        url: `/orders/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useCreateOrderMutation,
  useUpdateOrderMutation,
  useDeleteOrderMutation,
} = orderApi;