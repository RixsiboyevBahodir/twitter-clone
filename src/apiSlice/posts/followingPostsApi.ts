import { apiSlice } from "../apiSlice";
import type { PostResponse } from "./postsApi";

const followingPostsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    followingPosts: builder.query<PostResponse[], void>({
      query: () => ({
        url: "/feed",
        method: "GET",
      }),
    }),
  }),
});

export const { useFollowingPostsQuery } = followingPostsApi;
