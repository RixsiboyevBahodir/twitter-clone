import { apiSlice } from "../apiSlice";

const savePostByIdApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    savePostById: builder.mutation({
      query: (id) => ({
        url: `posts/${id}/bookmark`,
        method: "POST",
      }),
      invalidatesTags: ["post"],
    }),
  }),
});

export const { useSavePostByIdMutation } = savePostByIdApi;
