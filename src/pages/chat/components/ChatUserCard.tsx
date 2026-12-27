import ChatAvatar from "./ChatAvatar";

type ChatUserCardProps = {
  name: string;
  avatar?: string | null;
  lastMessage: string | null;
  time: string | null;
  unreadCount?: number;
  isActive?: boolean;
  isOnline?: boolean;
};

export default function ChatUserCard({
  name,
  avatar,
  lastMessage,
  time,
  unreadCount = 0,
  isActive,
  isOnline,
}: ChatUserCardProps) {
  return (
    <button
      className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl p-2.5 text-left transition-colors ${
        isActive ? "bg-gray-100" : "hover:bg-gray-50"
      }`}
    >
      <ChatAvatar avatar={avatar} isOnline={isOnline} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[15px] font-semibold">{name}</p>
          <span className="shrink-0 text-[13px] text-gray-500">
            {time &&
              new Date(time).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })}
          </span>
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p
            className={`truncate text-[14px] ${
              unreadCount > 0 ? "font-semibold" : "text-gray-500"
            }`}
          >
            {lastMessage}
          </p>
          {unreadCount > 0 && (
            <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-sky-500 px-1.5 text-xs font-semibold text-white">
              {unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
