import { apiSlice } from "../apiSlice";
import type { MarkAsReadResponse } from "../../type/messageTypes";

const markAsReadByIdApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    markAsReadById: builder.mutation<MarkAsReadResponse, number>({
      query: (id) => ({
        url: `/conversations/${id}/read`,
        method: "PUT",
      }),
    }),
  }),
});

export const { useMarkAsReadByIdMutation } = markAsReadByIdApi;
