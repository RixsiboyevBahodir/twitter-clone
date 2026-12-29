import { apiSlice } from "../apiSlice";
import type { SendMessageRequest, SendMessageResponse } from "../../type/messageTypes";

const sendMessageByIdApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    sendMessageById: builder.mutation<SendMessageResponse, SendMessageRequest>({
      query: ({ id, text }) => ({
        url: `/conversations/${id}/messages`,
        method: "POST",
        body: { text },
      }),
      invalidatesTags: ["Messages", "ChatMessages"],
    }),
  }),
});

export const { useSendMessageByIdMutation } = sendMessageByIdApi;
