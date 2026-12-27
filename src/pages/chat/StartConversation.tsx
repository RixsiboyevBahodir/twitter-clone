import { MessageCircle } from "lucide-react";

export default function StartConversation() {
  return (
    <section className="flex min-w-0 flex-1 flex-col items-center justify-center px-6 text-center">
      <div className="flex size-24 items-center justify-center rounded-full bg-gray-100">
        <MessageCircle className="size-11" />
      </div>
      <h2 className="mt-6 text-xl font-bold">Start Conversation</h2>
      <p className="mt-2 max-w-72 text-[15px] text-gray-500">
        Choose from your existing conversations, or start a new one.
      </p>
      <button className="mt-6 cursor-pointer rounded-full bg-black px-5 py-2 text-[15px] font-semibold text-white transition-colors hover:bg-gray-800">
        New chat
      </button>
    </section>
  );
}
