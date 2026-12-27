import { apiSlice } from "../apiSlice";
import type { Conversation } from "../../type/messageTypes";

const conversationsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    conversations: builder.query<Conversation[], void>({
      query: () => ({
        url: "/conversations",
        method: "GET",
      }),
      providesTags: ["Messages"],
    }),
  }),
});

export const { useConversationsQuery } = conversationsApi;