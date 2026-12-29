import { apiSlice } from "../apiSlice";
import type { DeleteMessageRequest } from "../../type/messageTypes";

const deleteMessageByIdsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    deleteMessageByIds: builder.mutation<unknown, DeleteMessageRequest>({
      query: ({ id, messageId }) => ({
        url: `/conversations/${id}/messages/${messageId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Messages", "ChatMessages"],
    }),
  }),
});

export const { useDeleteMessageByIdsMutation } = deleteMessageByIdsApi;
