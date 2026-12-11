import { apiSlice } from "../apiSlice";

const hashtagsPostApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    hashtagsPost: builder.query<any, string>({
      query: (theme: string) => ({
        url: `hashtags/${theme}/posts`,
        method: "GET",
      }),
    }),
  }),
});

export const { useHashtagsPostQuery } = hashtagsPostApi;
