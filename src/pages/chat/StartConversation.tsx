import { LuMessageCirclePlus } from "react-icons/lu";

export default function StartConversation() {
  return (
    <div className="flex w-full min-w-0 flex-col items-center justify-center px-8 text-center">
      <LuMessageCirclePlus className="size-7 text-blue-500" />
      <h2 className="mt-5 text-2xl font-bold">Start a conversation</h2>
      <p className="mt-2 max-w-xs text-[15px] text-gray-500">
        Choose from your existing conversations, or start a new one.
      </p>
      <button
        className="mt-6 cursor-pointer rounded-full bg-sky-500 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-sky-600"
      >
        New chat
      </button>
    </div>
  );
}
