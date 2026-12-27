import { Ellipsis, SendHorizontal, Smile } from "lucide-react";
import ChatAvatar from "./components/ChatAvatar";
import MessageBubble from "./components/MessageBubble";
import { useGetMessagesByIdQuery } from "../../apiSlice/directMessages/getMessagesByIdApi";

export default function Chat() {

  const {data} = useGetMessagesByIdQuery(0)
  console.log(data)

  return (
    <section className="flex min-w-0 flex-1 flex-col">
      <header className="flex items-center gap-2.5 px-5 py-3">
        <ChatAvatar isOnline />
        <h2 className="truncate text-[17px] font-semibold">User Name</h2>
        <button className="ml-auto flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full shadow-md transition-colors hover:bg-gray-100">
          <Ellipsis className="size-5" />
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4">
        <div className="flex flex-col items-center gap-3 pt-10 pb-6">
          <p className="text-[15px] text-gray-500">Joined February 2024</p>
          <button className="cursor-pointer rounded-full bg-gray-200 px-5 py-2 text-[15px] font-semibold transition-colors hover:bg-gray-300">
            View Profile
          </button>
        </div>

        <p className="py-4 text-center text-[13px] text-gray-500">
          Today 14:11
        </p>

        <MessageBubble text="Salom, qalaysiz?" />
        <MessageBubble text="Yaxshi, rahmat!" isMine />
        <p className="pr-3 text-right text-[13px] text-gray-500">Seen</p>
      </div>

      <div className="flex items-center gap-2 px-5 py-4">
        <button className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200">
          <Smile className="size-5" />
        </button>
        <div className="flex h-11 min-w-0 flex-1 items-center rounded-full bg-gray-100 pr-1.5 pl-4 focus-within:ring-2 focus-within:ring-sky-500">
          <input
            placeholder="Message"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-gray-500"
          />
          <button className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-sky-500 text-white transition-colors hover:bg-sky-600">
            <SendHorizontal className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
