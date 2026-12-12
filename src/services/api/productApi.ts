import { baseApi } from "./baseApi";

export interface Product {
  id: number;
  name: string;
  slug: string | null;
  description: string | null;
  price: number;
  salePrice: number | null;
  categoryId: number | null;
  brandId: number | null;
  collectionId: number | null;
  supplierId: number | null;
  sku: string | null;
  status: "active" | "inactive" | "draft";
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductRequest {
  name: string;
  description?: string;
  price: number;
  salePrice?: number | null;
  categoryId?: number | null;
  brandId?: number | null;
  collectionId?: number | null;
  sku?: string;
  status: "active" | "inactive" | "draft";
  isFeatured: boolean;
}

export interface ProductResponse {
  success: boolean;
  message: string;
  data: Product;
}

export interface ProductsResponse {
  success: boolean;
  message: string;
  data: Product[];
}

export interface ProductOption {
  id: number;
  name: string;
}

interface OptionsResponse {
  success: boolean;
  message: string;
  data: ProductOption[];
}

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, void>({
      query: () => "/products",
      providesTags: ["Product"],
    }),

    getProductById: builder.query<ProductResponse, number>({
      query: (id) => `/products/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "Product", id },
      ],
    }),

    createProduct: builder.mutation<ProductResponse, ProductRequest>({
      query: (body) => ({
        url: "/products",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Product", "Admin"],
    }),

    updateProduct: builder.mutation<
      ProductResponse,
      { id: number; body: Partial<ProductRequest> }
    >({
      query: ({ id, body }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Product", "Admin"],
    }),

    deleteProduct: builder.mutation<
      { success: boolean; message: string },
      number
    >({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product", "Admin"],
    }),

    getProductCategories: builder.query<OptionsResponse, void>({
      query: () => "/categories",
      providesTags: ["Category"],
    }),

    getProductBrands: builder.query<OptionsResponse, void>({
      query: () => "/brands",
      providesTags: ["Brand"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetProductCategoriesQuery,
  useGetProductBrandsQuery,
} = productApi;