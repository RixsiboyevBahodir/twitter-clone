import { useRef, useState, type FormEvent } from "react";
import { Toast } from "@base-ui/react";
import EmojiPicker from "emoji-picker-react";
import { FaRegFaceSmile } from "react-icons/fa6";
import { LuSendHorizontal } from "react-icons/lu";
import { useSendMessageByIdMutation } from "../../../apiSlice/directMessages/sendMessageByIdApi";

interface MessageInputProps {
  conversationId: number;
}

export default function MessageInput({ conversationId }: MessageInputProps) {
  const [text, setText] = useState("");
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [sendMessage, { isLoading }] = useSendMessageByIdMutation();
  const toastManager = Toast.useToastManager();
  const messageText = text.trim();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!messageText || isLoading) return;

    setText("");
    setIsEmojiPickerOpen(false);
    try {
      await sendMessage({ id: conversationId, text: messageText }).unwrap();
    } catch (error) {
      toastManager.add({
        title:"Xabar yuborilmadi",
        type: "error",
      });
    }
  };

  const handleEmojiSelect = (emoji: { emoji: string }) => {
    const input = inputRef.current;
    if (!input) return;

    const start = input.selectionStart ?? text.length;
    const end = input.selectionEnd ?? text.length;
    setText(
      (current) => current.slice(0, start) + emoji.emoji + current.slice(end),
    );
    setIsEmojiPickerOpen(false);

    requestAnimationFrame(() => {
      input.focus();
      const cursorPosition = start + emoji.emoji.length;
      input.setSelectionRange(cursorPosition, cursorPosition);
    });
  };

  return (
    <div className="relative">
      {isEmojiPickerOpen && (
        <div className="absolute bottom-full left-0 z-50 w-[min(320px,100%)]">
          <EmojiPicker
            width="100%"
            height={350}
            previewConfig={{ showPreview: false }}
            onEmojiClick={handleEmojiSelect}
          />
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 py-4">
        <button
          type="button"
          aria-label="Choose emoji"
          aria-expanded={isEmojiPickerOpen}
          onClick={() => setIsEmojiPickerOpen((open) => !open)}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200"
        >
          <FaRegFaceSmile className="size-5" />
        </button>
        <div className="flex h-11 min-w-0 flex-1 items-center rounded-full bg-gray-100 pr-1.5 pl-4 focus-within:ring-2 focus-within:ring-sky-500">
          <input
            ref={inputRef}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Message"
            className="min-w-0 flex-1 text-[15px] outline-none placeholder:text-gray-500"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={!messageText || isLoading}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-sky-500 text-white transition-colors hover:bg-sky-600 disabled:cursor-default disabled:opacity-50"
          >
            <LuSendHorizontal className="size-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
