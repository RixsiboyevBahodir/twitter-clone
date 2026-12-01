import { apiSlice } from "../apiSlice";
import type { UserByIdResponse } from "../../type/userTypes";

const userByIdApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    userById: builder.query<UserByIdResponse, number>({
      query: (id) => `/users/${id}`,
    }),
  }),
});

export const { useUserByIdQuery } = userByIdApi;
