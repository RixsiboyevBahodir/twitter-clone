import { apiSlice } from "../apiSlice";
import type { PostsCommentResponse } from "../../type/commentTypes";

const postCommentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    postComment: builder.query<PostsCommentResponse, number>({
      query: (id) => ({
        url: `posts/${id}/comments`,
        method: "GET",
      }),
    }),
  }),
});

export const { usePostCommentQuery } = postCommentApi;
