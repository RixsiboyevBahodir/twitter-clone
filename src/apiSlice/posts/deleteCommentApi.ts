import { apiSlice } from "../apiSlice";

interface DeleteCommentPayload {
  postId: string | number;
  commentId: string | number;
}

const deleteCommentApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    deleteComment: builder.mutation<unknown, DeleteCommentPayload>({
      query: ({ postId, commentId }) => ({
        url: `posts/${postId}/comments/${commentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["post"],
    }),
  }),
});

export const { useDeleteCommentMutation } = deleteCommentApi;