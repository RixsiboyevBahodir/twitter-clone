import { apiSlice } from "../apiSlice";

const notificationCountApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    notificationCount: builder.query<any[], void>({
      query: () => ({
        url: "notifications/unread-count",
        method: "GET",
      }),
    }),
  }),
});

export const { useNotificationCountQuery } = notificationCountApi;
