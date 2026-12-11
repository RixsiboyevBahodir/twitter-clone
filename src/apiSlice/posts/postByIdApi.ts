import { apiSlice } from "../apiSlice";
import type { PostResponse } from "./postsApi";

const postByIdApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    postById: builder.query<PostResponse, number | string>({
      query: (id: number | string) => ({
        url: `posts/${id}`,
        method: "GET",
      }),
      providesTags: ["post"],
    }),
  }),
});

export const { usePostByIdQuery } = postByIdApi;
