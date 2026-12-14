import type { Notifications } from "../../type/notificationTypes";
import { apiSlice } from "../apiSlice";

const notificationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    notification: builder.query<Notifications[], void>({
      query: () => ({
        url: "notifications",
        method: "GET",
        providesTags: ["Notification"],
      }),
    }),
  }),
});

export const { useNotificationQuery } = notificationApi;
