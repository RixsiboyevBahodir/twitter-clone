import { apiSlice } from "../apiSlice";
import type { PostResponse } from "./postsApi";

const postByIdApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    postById: builder.query<PostResponse, number>({
      query: (id) => ({
        url: `posts/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const { usePostByIdQuery } = postByIdApi;
