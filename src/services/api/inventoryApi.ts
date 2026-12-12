import { baseApi } from "./baseApi";

export interface InventoryItem {
  id: number;
  productId: number;
  supplierId: number | null;
  variantId: number | null;
  quantity: number;
  reservedQuantity: number;
  lowStockLimit: number;
  createdAt: string;
  updatedAt: string;
}

export interface InventoryRequest {
  productId: number;
  supplierId?: number | null;
  variantId?: number | null;
  quantity: number;
  reservedQuantity?: number;
  lowStockLimit?: number;
}

interface InventoryResponse {
  success: boolean;
  message: string;
  data: InventoryItem;
}

interface InventoryListResponse {
  success: boolean;
  message: string;
  data: InventoryItem[];
}

export const inventoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getInventory: builder.query<InventoryListResponse, void>({
      query: () => "/inventory",
      providesTags: ["Inventory"],
    }),

    getInventoryById: builder.query<InventoryResponse, number>({
      query: (id) => `/inventory/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "Inventory", id },
      ],
    }),

    createInventory: builder.mutation<
      InventoryResponse,
      InventoryRequest
    >({
      query: (body) => ({
        url: "/inventory",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Inventory"],
    }),

    updateInventory: builder.mutation<
      InventoryResponse,
      { id: number; body: Partial<InventoryRequest> }
    >({
      query: ({ id, body }) => ({
        url: `/inventory/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Inventory"],
    }),

    deleteInventory: builder.mutation<
      { success: boolean; message: string },
      number
    >({
      query: (id) => ({
        url: `/inventory/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Inventory"],
    }),
  }),
});

export const {
  useGetInventoryQuery,
  useGetInventoryByIdQuery,
  useCreateInventoryMutation,
  useUpdateInventoryMutation,
  useDeleteInventoryMutation,
} = inventoryApi;