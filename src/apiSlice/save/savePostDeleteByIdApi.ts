import { apiSlice } from "../apiSlice";

const savePostDeleteByIdApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    savePostDeleteById: builder.mutation({
      query: (id) => ({
        url: `posts/${id}/bookmark`,
        method: "DELETE",
      }),
      invalidatesTags: ["post"],
    }),
  }),
});

export const { useSavePostDeleteByIdMutation } = savePostDeleteByIdApi;
