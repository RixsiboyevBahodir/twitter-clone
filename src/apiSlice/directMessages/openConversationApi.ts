import { apiSlice } from "../apiSlice";
import type { Conversation, OpenConversationRequest } from "../../type/messageTypes";

const openConversationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    openConversation: builder.mutation<Conversation, OpenConversationRequest>({
      query: (body) => ({
        url: "/conversations",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useOpenConversationMutation } = openConversationApi;
