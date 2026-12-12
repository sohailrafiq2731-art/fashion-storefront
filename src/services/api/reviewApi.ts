import { baseApi } from "./baseApi";

export interface Review {
  id: number;
  userId: number;
  productId: number;
  rating: number;
  comment: string | null;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewRequest {
  userId: number;
  productId: number;
  rating: number;
  comment?: string;
  isApproved?: boolean;
}

interface ReviewsResponse {
  success: boolean;
  message: string;
  data: Review[];
}

interface ReviewResponse {
  success: boolean;
  message: string;
  data: Review;
}

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getReviews: builder.query<ReviewsResponse, void>({
      query: () => "/reviews",
      providesTags: ["Review"],
    }),

    getReviewById: builder.query<ReviewResponse, number>({
      query: (id) => `/reviews/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "Review", id },
      ],
    }),

    createReview: builder.mutation<ReviewResponse, ReviewRequest>({
      query: (body) => ({
        url: "/reviews",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Review"],
    }),

    updateReview: builder.mutation<
      ReviewResponse,
      { id: number; body: Partial<ReviewRequest> }
    >({
      query: ({ id, body }) => ({
        url: `/reviews/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Review"],
    }),

    deleteReview: builder.mutation<
      { success: boolean; message: string },
      number
    >({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Review"],
    }),
  }),
});

export const {
  useGetReviewsQuery,
  useGetReviewByIdQuery,
  useCreateReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;