import { Search } from "lucide-react";
import ChatUserCard from "./components/ChatUserCard";
import { useConversationsQuery } from "../../apiSlice/directMessages/conversationsApi";

export default function UsersChats() {
  const { data } = useConversationsQuery();
  return (
    <aside className="flex w-[36%] shrink-0 flex-col border-r">
      <h1 className="pt-4 text-center text-lg font-bold">Chat</h1>
      <div className="relative m-3">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-gray-400" />
        <input
          placeholder="Search"
          className="h-11 w-full rounded-full bg-gray-100 pr-4 pl-11 text-[15px] outline-none placeholder:text-gray-500 focus:ring-2 focus:ring-sky-500"
        />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3 pt-1 pb-3">
        {data?.map((conversation, index) => (
          <ChatUserCard
            key={index}
            name={conversation.other_name}
            lastMessage={conversation.last_message_text}
            time={conversation.last_message_created_at}
            unreadCount={conversation.unread_count}
            isOnline={conversation.other_is_online}
          />
        ))}
      </div>
    </aside>
  );
}
