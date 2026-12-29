import { apiSlice } from "../apiSlice";
import type { SearchPost } from "../../type/searchTypes";

const searchPostsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    searchPosts: builder.query<SearchPost[], string>({
      query: (text) => ({
        url: "search/posts",
        params: { q: text },
        method: "GET",
      }),
    }),
  }),
});

export const { useLazySearchPostsQuery } = searchPostsApi;
