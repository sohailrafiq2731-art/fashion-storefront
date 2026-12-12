import { baseApi } from "./baseApi";

export type ReturnStatus =
  | "requested"
  | "approved"
  | "rejected"
  | "received"
  | "refunded";

export interface ReturnItem {
  id: number;
  orderId: number;
  userId: number;
  orderItemId: number | null;
  reason: string;
  status: ReturnStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ReturnRequest {
  orderId: number;
  userId: number;
  orderItemId?: number | null;
  reason: string;
  status?: ReturnStatus;
}

interface ReturnsResponse {
  success: boolean;
  message: string;
  data: ReturnItem[];
}

interface ReturnResponse {
  success: boolean;
  message: string;
  data: ReturnItem;
}

export const returnApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getReturns: builder.query<ReturnsResponse, void>({
      query: () => "/returns",
      providesTags: ["Return"],
    }),

    getReturnById: builder.query<ReturnResponse, number>({
      query: (id) => `/returns/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Return", id }],
    }),

    createReturn: builder.mutation<ReturnResponse, ReturnRequest>({
      query: (body) => ({
        url: "/returns",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Return"],
    }),

    updateReturn: builder.mutation<
      ReturnResponse,
      { id: number; body: Partial<ReturnRequest> }
    >({
      query: ({ id, body }) => ({
        url: `/returns/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Return", "Order"],
    }),

    deleteReturn: builder.mutation<
      { success: boolean; message: string },
      number
    >({
      query: (id) => ({
        url: `/returns/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Return", "Order"],
    }),
  }),
});

export const {
  useGetReturnsQuery,
  useGetReturnByIdQuery,
  useCreateReturnMutation,
  useUpdateReturnMutation,
  useDeleteReturnMutation,
} = returnApi;