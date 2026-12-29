import { FaUserCircle } from "react-icons/fa";
import type { Conversation } from "../../../type/messageTypes";
import ChatDropdownMenu from "./ChatDropdownMenu";

interface ChatHeaderProps {
  id: string | undefined;
  user: Conversation | undefined;
}

export default function ChatHeader({ id, user }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-2">
        <div className="relative">
          <FaUserCircle className="text-[150px] text-gray-500 size-13" />
          <p
            className={`absolute top-9 right-1 w-4 h-4 rounded-full ${user?.other_is_online ? `bg-green-600` : `bg-gray-400`}  border-2 border-white`}
          ></p>
        </div>
        <div>
          <p className="font-medium text-[17px]">{user?.other_name}</p>
          <p className="text-[14px] text-gray-600">@{user?.other_username}</p>
        </div>
      </div>
      {id && <ChatDropdownMenu conversationId={Number(id)} />}
    </div>
  );
}
