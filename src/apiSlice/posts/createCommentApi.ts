import { apiSlice } from "../apiSlice";

interface CreateCommentPayload {
  postId: number;
  text: string;
  media_url?: string;
}

const createCommentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createComment: builder.mutation<unknown, CreateCommentPayload>({
      query: ({ postId, text, media_url }) => ({
        url: `posts/${postId}/comments`,
        method: "POST",
        body: { text, media_url },
      }),
      invalidatesTags: ["post"],
    }),
  }),
});

export const { useCreateCommentMutation } = createCommentApi;
