import { apiSlice } from "../apiSlice";

const deleteConversationByIdApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    deleteConversationById: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/conversations/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Messages"],
    }),
  }),
});

export const { useDeleteConversationByIdMutation } = deleteConversationByIdApi;
