import { baseApi } from "./baseApi";

export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

interface NotificationsResponse {
  success: boolean;
  message: string;
  data: Notification[];
}

interface UpdateNotificationRequest {
  id: number;
  isRead: boolean;
}

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<NotificationsResponse, void>({
      query: () => "/notifications",
      providesTags: ["Notification"],
    }),

    updateNotification: builder.mutation<
      unknown,
      UpdateNotificationRequest
    >({
      query: ({ id, isRead }) => ({
        url: `/notifications/${id}`,
        method: "PUT",
        body: { isRead },
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useUpdateNotificationMutation,
} = notificationApi;