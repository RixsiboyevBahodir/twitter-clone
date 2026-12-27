import { Ellipsis, HeartPlus, Reply } from "lucide-react";

type MessageBubbleProps = {
  text: string;
  isMine?: boolean;
};

export default function MessageBubble({
  text,
  isMine = false,
}: MessageBubbleProps) {
  return (
    <div
      className={`group mb-1 flex items-center gap-2 ${isMine ? "justify-end" : ""}`}
    >
      {isMine && (
        <div className="flex shrink-0 gap-3 px-1.5 text-gray-600 opacity-0 transition-opacity group-hover:opacity-100">
          <Ellipsis className="size-4.5 cursor-pointer" />
          <Reply className="size-4.5 cursor-pointer" />
          <HeartPlus className="size-4.5 cursor-pointer" />
        </div>
      )}
      <p
        className={`max-w-[70%] rounded-3xl px-4 py-2.5 text-[15px] wrap-anywhere ${
          isMine ? "bg-sky-500 text-white" : "bg-gray-100"
        }`}
      >
        {text}
      </p>
    </div>
  );
}
