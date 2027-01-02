import { apiSlice } from "../apiSlice";
import type { SearchUser } from "../../type/searchTypes";

const searchUsersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    searchUsers: builder.query<SearchUser[], string>({
      query: (username) => ({
        url: "search/users",
        params: { q: username },
        method: "GET",
      }),
    }),
  }),
});

export const { useSearchUsersQuery, useLazySearchUsersQuery } = searchUsersApi;
