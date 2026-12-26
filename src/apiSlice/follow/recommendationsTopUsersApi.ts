import type { RecommendedUser } from "../../type/userTypes";
import { apiSlice } from "../apiSlice";

const recommendationsTopUsersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    recommendationsTopUser: builder.query<
      RecommendedUser[],
      { period: string; limit: number }
    >({
      query: ({ period, limit }) => ({
        url: `users/recommendations/top-creators?period=${period}&limit=${limit}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useRecommendationsTopUserQuery } = recommendationsTopUsersApi;
