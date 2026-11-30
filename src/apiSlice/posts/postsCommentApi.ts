import { apiSlice } from "../apiSlice";

const postsCommentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    postsComment: builder.query({
      query: (id) => ({
        url: `posts/${id}/comments`,
        method: "GET",
      }),
    }),
  }),
});

export const { usePostsCommentQuery } = postsCommentApi;
