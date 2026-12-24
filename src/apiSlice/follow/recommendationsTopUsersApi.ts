import type { RecommendedUser } from "../../type/userTypes";
import { apiSlice } from "../apiSlice";

const recommendationsTopUsersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    recommendationsTopUser: builder.query<RecommendedUser[], void>({
      query: () => ({
        url: `users/recommendations/top-creators?period=month&limit=10`,
        method: "GET",
      }),
    }),
  }),
});

export const { useRecommendationsTopUserQuery } = recommendationsTopUsersApi;
