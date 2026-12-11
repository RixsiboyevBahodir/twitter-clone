import { apiSlice } from "../apiSlice";

const postsViewApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    postsView: builder.mutation({
      query: (id: number | string) => ({
        url: `posts/${id}/view`,
        method: "POST",
      }),
      invalidatesTags: ["post"],
    }),
  }),
});

export const { usePostsViewMutation } = postsViewApi;
