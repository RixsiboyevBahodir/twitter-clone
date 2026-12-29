import type { Message } from "../../../type/messageTypes";
import MessageDropdownMenu from "./MessageDropdownMenu";

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

export default function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  return (
    <div className="flex flex-col gap-1">
      <p className="py-4 text-center text-[13px] text-gray-500">
        {new Date(message.created_at).toLocaleString("uz-UZ", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Tashkent",
        })}
      </p>
      {!isOwn ? (
        <p className="max-w-[70%] self-start rounded-3xl bg-gray-100 px-4 py-2.5 text-[15px] wrap-anywhere">
          {message.text}
        </p>
      ) : (
        <div className="group flex items-center justify-end gap-1">
          <MessageDropdownMenu
            conversationId={message.conversation_id}
            messageId={message.id}
          />
          <p className="max-w-[70%] rounded-3xl bg-sky-500 px-4 py-2.5 text-[15px] wrap-anywhere text-white">
            {message.text}
          </p>
        </div>
      )}
      {isOwn && (
        <p className="pr-3 text-right text-[13px] text-gray-500">
          {message.is_read ? "Seen" : "Sent"}
        </p>
      )}
    </div>
  );
}
