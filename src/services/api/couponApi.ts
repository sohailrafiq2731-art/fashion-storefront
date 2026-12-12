import { baseApi } from "./baseApi";

export interface Coupon {
  id: number;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number | string;
  minOrderAmount: number | string;
  maxUses: number | null;
  usedCount: number;
  expiryDate: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CouponRequest {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderAmount?: number;
  maxUses?: number | null;
  expiryDate?: string | null;
  isActive?: boolean;
}

interface CouponsResponse {
  success: boolean;
  message: string;
  data: Coupon[];
}

interface CouponResponse {
  success: boolean;
  message: string;
  data: Coupon;
}

export const couponApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCoupons: builder.query<CouponsResponse, void>({
      query: () => "/coupons",
      providesTags: ["Coupon"],
    }),

    getCouponById: builder.query<CouponResponse, number>({
      query: (id) => `/coupons/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "Coupon", id },
      ],
    }),

    createCoupon: builder.mutation<CouponResponse, CouponRequest>({
      query: (body) => ({
        url: "/coupons",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Coupon"],
    }),

    updateCoupon: builder.mutation<
      CouponResponse,
      { id: number; body: Partial<CouponRequest> }
    >({
      query: ({ id, body }) => ({
        url: `/coupons/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Coupon"],
    }),

    deleteCoupon: builder.mutation<
      { success: boolean; message: string },
      number
    >({
      query: (id) => ({
        url: `/coupons/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Coupon"],
    }),
  }),
});

export const {
  useGetCouponsQuery,
  useGetCouponByIdQuery,
  useCreateCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
} = couponApi;