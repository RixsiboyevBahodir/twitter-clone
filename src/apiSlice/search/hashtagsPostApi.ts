import { apiSlice } from "../apiSlice";

export interface HashtagPost {
  id: number;
  user_id: number;
  text: string;
  media_url: string | null;
  media_type: string | null;
  created_at: string;
  name: string;
  username: string;
  avatar: string | null;
  is_verified?: boolean;
}

const hashtagsPostApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    hashtagsPost: builder.query<HashtagPost[], string>({
      query: (theme: string) => ({
        url: `hashtags/${encodeURIComponent(theme)}/posts`,
        method: "GET",
      }),
    }),
  }),
});

export const { useHashtagsPostQuery } = hashtagsPostApi;
