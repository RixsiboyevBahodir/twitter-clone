import type { RecommendedUser } from "../../type/userTypes";
import { apiSlice } from "../apiSlice";

const recommendationsFollowingApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    recommendationsFollowing: builder.query<
      RecommendedUser[],
      { limit: number }
    >({
      query: ({ limit }) => ({
        url: `users/recommendations/following-network?limit=${limit}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useRecommendationsFollowingQuery } = recommendationsFollowingApi;
