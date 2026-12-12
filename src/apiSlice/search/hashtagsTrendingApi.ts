import { apiSlice } from "../apiSlice";

const hashtagsTrendingApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    hashtagsTrending: builder.query({
      query: () => ({
        url: "hashtags/trending",
        method: "GET",
      }),
    }),
  }),
});

export const { useHashtagsTrendingQuery } = hashtagsTrendingApi;