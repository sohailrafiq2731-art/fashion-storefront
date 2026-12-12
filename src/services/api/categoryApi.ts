import { baseApi } from "./baseApi";

export interface Category {
  id: number;
  name: string;
  slug: string | null;
  description: string | null;
  parentId: number | null;
  image: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryRequest {
  name: string;
  description?: string;
  parentId?: number | null;
  image?: string | null;
  isActive?: boolean;
}

interface CategoriesResponse {
  success: boolean;
  message: string;
  data: Category[];
}

interface CategoryResponse {
  success: boolean;
  message: string;
  data: Category;
}

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<CategoriesResponse, void>({
      query: () => "/categories",
      providesTags: ["Category"],
    }),

    createCategory: builder.mutation<CategoryResponse, CategoryRequest>({
      query: (body) => ({
        url: "/categories",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Category", "Product"],
    }),

    updateCategory: builder.mutation<
      CategoryResponse,
      { id: number; body: Partial<CategoryRequest> }
    >({
      query: ({ id, body }) => ({
        url: `/categories/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Category", "Product"],
    }),

    deleteCategory: builder.mutation<
      { success: boolean; message: string },
      number
    >({
      query: (id) => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Category", "Product"],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;