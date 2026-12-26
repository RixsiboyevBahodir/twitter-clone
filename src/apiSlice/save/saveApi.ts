import { apiSlice } from "../apiSlice";
import type { PostResponse } from "../posts/postsApi";

const saveApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    save: builder.query<PostResponse[], void>({
      query: () => "/users/me/bookmarks",
      providesTags: ["post"],
    }),
  }),
});

export const { useSaveQuery } = saveApi;
