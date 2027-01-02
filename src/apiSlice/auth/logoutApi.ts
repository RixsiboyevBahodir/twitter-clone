import { apiSlice } from "../apiSlice";

const logoutApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    logout: builder.mutation<unknown, string>({
      query: (refreshToken) => ({
        url: "/auth/logout",
        method: "POST",
        body: { refresh_token: refreshToken },
      }),
    }),
  }),
});
export const { useLogoutMutation } = logoutApi;
