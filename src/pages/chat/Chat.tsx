import { skipToken } from "@reduxjs/toolkit/query";
import { useLocation, useParams } from "react-router-dom";
import { useGetMessagesByIdQuery } from "../../apiSlice/directMessages/getMessagesByIdApi";
import { useConversationsQuery } from "../../apiSlice/directMessages/conversationsApi";
import useAuthStore from "../../store/authLocalStorage";
import { useMarkAsReadByIdMutation } from "../../apiSlice/directMessages/markAsReadByIdApi";
import { useEffect, useLayoutEffect, useRef } from "react";
import ChatHeader from "./components/ChatHeader";
import MessageBubble from "./components/MessageBubble";
import MessageInput from "./components/MessageInput";
import type { Conversation } from "../../type/messageTypes";

export default function Chat() {
  const { id } = useParams();
  const location = useLocation();
  const messagesRef = useRef<HTMLDivElement>(null);
  const { data: messages } = useGetMessagesByIdQuery(id ?? skipToken);
  const [markAsRead] = useMarkAsReadByIdMutation();
  const { data: conversations } = useConversationsQuery();
  // The list omits conversations without messages, so a new chat comes from NewChatModal.
  const user: Conversation | undefined =
    conversations?.find((c) => c.id === Number(id)) ??
    location.state?.conversation;
  const userId = useAuthStore((state) => state.user?.id);
  console.log(messages);

  useEffect(() => {
    if (!id) return;
    markAsRead(Number(id));
  }, [id]);

  const lastMessageId = messages?.[messages.length - 1]?.id;

  useLayoutEffect(() => {
    const container = messagesRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [id, lastMessageId]);

  return (
    <div className="flex flex-col w-full min-w-0 px-5 py-2">
      <ChatHeader id={id} user={user} />
      <div ref={messagesRef} className="min-h-0 flex-1 overflow-y-auto">
        <div className="flex flex-col items-center gap-3 pt-10 pb-6">
          <p className="text-[15px] text-gray-500">
            {user?.other_joined_at &&
              new Date(user.other_joined_at).toLocaleDateString("uz-UZ")}
          </p>
          <button className="cursor-pointer rounded-full bg-gray-200 px-5 py-2 text-[15px] font-semibold transition-colors hover:bg-gray-300">
            View Profile
          </button>
        </div>
        {messages?.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isOwn={userId === message.sender_id}
          />
        ))}
      </div>
      {id && <MessageInput key={id} conversationId={Number(id)} />}
    </div>
  );
}
