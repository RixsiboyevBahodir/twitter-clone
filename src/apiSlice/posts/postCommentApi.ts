import { apiSlice } from "../apiSlice";
import type { PostsCommentResponse } from "../../type/commentTypes";

const postCommentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    postComment: builder.query<PostsCommentResponse, number | string>({
      query: (id: number | string) => ({
        url: `posts/${id}/comments`,
        method: "GET",
      }),
      providesTags: ["post"],
    }),
  }),
});

export const { usePostCommentQuery } = postCommentApi;
