import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ChatUserCard({
  name,
  lastMessage,
  isOnline,
  count,
  time,
  id,
}: {
  name: string;
  lastMessage: string | null;
  isOnline: boolean;
  count: number;
  time: string | null;
  id: number;
}) {
  const navigate = useNavigate();

  return (
    <button
      className="flex cursor-pointer gap-2 hover:bg-gray-100 px-3 py-1 text-left"
      onClick={() => navigate(`/chat/${id}`)}
    >
      <div className="relative">
        <FaUserCircle className="text-[150px] text-gray-500 size-12" />
        <p
          className={`absolute top-8 right-0.5 w-4 h-4 rounded-full ${isOnline ? `bg-green-600` : `bg-gray-400`}  border-2 border-white`}
        ></p>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold">{name}</p>
        <p className="truncate text-[14px]">{lastMessage}</p>
      </div>
      <div className="flex flex-col items-end">
        <p className="text-[13px] text-gray-500">
          {time &&
            new Date(time).toLocaleTimeString([], {
              hour: "numeric",
              minute: "2-digit",
            })}
        </p>
        {count > 0 ? (
          <p className="bg-blue-500 px-2 py-0.5 rounded-full text-white text-[12px]">
            {count}
          </p>
        ) : (
          ""
        )}
      </div>
    </button>
  );
}
