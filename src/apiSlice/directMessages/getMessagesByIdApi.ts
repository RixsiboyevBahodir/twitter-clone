import { apiSlice } from "../apiSlice";
import type { Message } from "../../type/messageTypes";

const getMessagesByIdApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMessagesById: builder.query<Message[], number | string>({
      query: (id) => ({
        url: `/conversations/${id}/messages`,
        method: "GET",
      }),
      providesTags: ["ChatMessages"],
    }),
  }),
});

export const { useGetMessagesByIdQuery } = getMessagesByIdApi;
