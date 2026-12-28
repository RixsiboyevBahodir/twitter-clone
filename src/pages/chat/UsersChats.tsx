import { IoSearchOutline } from "react-icons/io5";
import { Input } from "../../components/ui/input";
import ChatUserCard from "./components/ChatUserCard";
import { useConversationsQuery } from "../../apiSlice/directMessages/conversationsApi";
export default function UsersChats() {
  const { data } = useConversationsQuery();
  return (
    <div className="flex w-[50%] flex-col border-r">
      <div className="p-3 pb-6">
        <h1 className="text-center py-2 text-lg font-bold">Chat</h1>
        <div className="relative">
          <IoSearchOutline
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            className="pl-9 py-5 rounded-3xl bg-gray-100"
            placeholder="Search"
          />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {data?.map((conversation) => (
          <ChatUserCard
            name={conversation.other_name}
            lastMessage={conversation.last_message_text}
            isOnline={conversation.other_is_online}
            count={conversation.unread_count}
            time={conversation.last_message_created_at}
            id={conversation.id}
            key={conversation.id}
          />
        ))}
      </div>
    </div>
  );
}
