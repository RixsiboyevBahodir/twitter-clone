import { skipToken } from "@reduxjs/toolkit/query";
import { useParams } from "react-router-dom";
import { useGetMessagesByIdQuery } from "../../apiSlice/directMessages/getMessagesByIdApi";
import { FaUserCircle } from "react-icons/fa";
import { FaRegFaceSmile } from "react-icons/fa6";
import { LuSendHorizontal } from "react-icons/lu";
import { useConversationsQuery } from "../../apiSlice/directMessages/conversationsApi";
import useAuthStore from "../../store/authLocalStorage";
import { useMarkAsReadByIdMutation } from "../../apiSlice/directMessages/markAsReadByIdApi";
import { useEffect } from "react";

export default function Chat() {
  const { id } = useParams();
  const { data: messages } = useGetMessagesByIdQuery(id ?? skipToken);
  const [markAsRead] = useMarkAsReadByIdMutation();
  const { data: conversations } = useConversationsQuery();
  const user = conversations?.find((c: any) => c.id === Number(id));
  const userId = useAuthStore((state) => state.user?.id);
  console.log(messages);

  useEffect(() => {
    if (!id) return;
    markAsRead(Number(id));
  }, [id]);

  return (
    <div className="flex flex-col w-full min-w-0 px-5 py-2">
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
      <div className="min-h-0 flex-1 overflow-y-auto">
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
          <div className="flex flex-col gap-1" key={message.id}>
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
            {userId !== message.sender_id ? (
              <p className="max-w-[70%] self-start rounded-3xl bg-gray-100 px-4 py-2.5 text-[15px] wrap-anywhere">
                {message.text}
              </p>
            ) : (
              <p className="max-w-[70%] self-end rounded-3xl bg-sky-500 px-4 py-2.5 text-[15px] wrap-anywhere text-white">
                {message.text}
              </p>
            )}
            {userId === message.sender_id && (
              <p className="pr-3 text-right text-[13px] text-gray-500">
                {message.is_read ? "Seen" : "Sent"}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 py-4">
        <button className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200">
          <FaRegFaceSmile className="size-5" />
        </button>
        <div className="flex h-11 min-w-0 flex-1 items-center rounded-full bg-gray-100 pr-1.5 pl-4 focus-within:ring-2 focus-within:ring-sky-500">
          <input
            placeholder="Message"
            className="min-w-0 flex-1 text-[15px] outline-none placeholder:text-gray-500"
          />
          <button className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-sky-500 text-white transition-colors hover:bg-sky-600">
            <LuSendHorizontal className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
