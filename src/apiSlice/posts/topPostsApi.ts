import { apiSlice } from "../apiSlice";
import type { PostCardData } from "./postsApi";

export interface TopPostResponse extends PostCardData {
  location_name: string | null;
  latitude: number | null;
  longitude: number | null;
  unique_views_count: number;
  created_at: string;
}

const topPostsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    topPosts: builder.query<TopPostResponse[], string>({
      query: (period) => ({
        url: `posts/top?period=${period}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useTopPostsQuery } = topPostsApi;
