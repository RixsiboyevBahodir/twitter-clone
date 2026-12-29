import { apiSlice } from "../apiSlice";

interface Trending {
  name: string;
  posts_count: number;
}

const hashtagsTrendingApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    hashtagsTrending: builder.query<Trending[], void>({
      query: () => ({
        url: "hashtags/trending",
        method: "GET",
      }),
    }),
  }),
});

export const { useHashtagsTrendingQuery } = hashtagsTrendingApi;
