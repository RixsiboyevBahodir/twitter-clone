import { apiSlice } from "../apiSlice";

const notificationReadApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    notificationRead: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `notifications/${id}/read`,
        method: "PUT",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const { useNotificationReadMutation } = notificationReadApi;
