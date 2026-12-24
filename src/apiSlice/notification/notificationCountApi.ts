import type { NotificationCountResponse } from "../../type/notificationTypes";
import { apiSlice } from "../apiSlice";

const notificationCountApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    notificationCount: builder.query<NotificationCountResponse, void>({
      query: () => ({
        url: "notifications/unread-count",
        method: "GET",
      }),
      providesTags: ["Notification"],
    }),
  }),
});

export const { useNotificationCountQuery } = notificationCountApi;
