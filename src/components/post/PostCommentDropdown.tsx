import { useRef, useState } from "react";
import { ImagePlus, Send, Smile, X } from "lucide-react";
import EmojiPicker from "emoji-picker-react";
import { FaRegComment, FaUserCircle } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { Button } from "../ui/button";
import { usePostsCommentQuery } from "../../apiSlice/posts/postsCommentApi";
import { useCreateCommentMutation } from "../../apiSlice/posts/createCommentApi";
import { Toast } from "@base-ui/react";

interface CommentItem {
  id: number | string;
  name: string;
  username: string;
  avatar: string | null;
  text: string;
  mediaUrl: string | null;
  createdAt: string | null;
  isVerified: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getString(...values: unknown[]): string | null {
  return (
    values.find((value): value is string => typeof value === "string") ?? null
  );
}

function getCommentItems(data: unknown): CommentItem[] {
  let items: unknown[] = [];

  if (Array.isArray(data)) {
    items = data;
  } else if (isRecord(data)) {
    if (Array.isArray(data.comments)) {
      items = data.comments;
    } else if (Array.isArray(data.data)) {
      items = data.data;
    }
  }

  return items.filter(isRecord).map((item, index) => {
    const user = isRecord(item.user) ? item.user : {};
    const username =
      getString(item.username, item.user_name, user.username) ?? "user";

    return {
      id:
        typeof item.id === "number" || typeof item.id === "string"
          ? item.id
          : index,
      name: getString(item.name, item.full_name, user.name, username) ?? "User",
      username,
      avatar: getString(item.avatar, item.profile_picture, user.avatar),
      text: getString(item.text, item.content, item.comment) ?? "",
      mediaUrl: getString(item.media_url, item.mediaUrl),
      createdAt: getString(item.created_at, item.createdAt),
      isVerified: item.is_verified === true || user.is_verified === true,
    };
  });
}

function getMediaType(value: string): "image" | "video" {
  const path = value.split(/[?#]/, 1)[0].toLowerCase();
  return path.endsWith(".mp4") ? "video" : "image";
}

function formatCommentDate(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function PostCommentDropdown({
  postId,
  count,
  avatar,
  username,
  name,
  text,
  createdAt,
}: {
  postId: number;
  count: number;
  avatar: string;
  username: string;
  name: string;
  text: string;
  createdAt?: string;
}) {
  const [content, setContent] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [isMediaFieldOpen, setIsMediaFieldOpen] = useState(false);
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const mediaUrlInputRef = useRef<HTMLInputElement>(null);
  const mediaUrlValue = mediaUrl.trim();
  const canPost = content.trim().length > 0 || mediaUrlValue.length > 0;
  const [isOpen, setIsOpen] = useState(false);
  const toastManager = Toast.useToastManager();

  const { data, isFetching, refetch } = usePostsCommentQuery(postId, {
    skip: !isOpen,
  });

  const [commentData, { isLoading }] = useCreateCommentMutation();

  const resizeCommentInput = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(Math.max(textarea.scrollHeight, 44), 96)}px`;
    textarea.style.overflowY = textarea.scrollHeight > 96 ? "auto" : "hidden";
  };

  const comments = getCommentItems(data);
  const handleEmojiSelect = (emoji: { emoji: string }) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    setContent(
      (currentContent) =>
        currentContent.slice(0, start) +
        emoji.emoji +
        currentContent.slice(end),
    );
    setIsEmojiPickerOpen(false);

    requestAnimationFrame(() => {
      textarea.focus();
      resizeCommentInput();
      const cursorPosition = start + emoji.emoji.length;
      textarea.setSelectionRange(cursorPosition, cursorPosition);
    });
  };

  const handleCreateComment = async () => {
    if (!canPost) return;

    try {
      await commentData({
        postId,
        text: content.trim(),
        media_url: mediaUrlValue,
      }).unwrap();
      await refetch();
      setContent("");
      toastManager.add({
        title: "create post",
        type: "success",
      });
    } catch (error) {
      console.log(error);
      toastManager.add({
        title: "error is comment",
        type: "error",
      });
    }
  };

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          setIsEmojiPickerOpen(false);
        }
      }}
    >
      <AlertDialogTrigger
        render={
          <button
            type="button"
            aria-label="Open comments"
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-none text-[13px] transition-all duration-200 hover:text-blue-400"
          >
            <FaRegComment className="text-[17px]" /> {count}
          </button>
        }
      />
      <AlertDialogContent
        size="default"
        className="fixed left-1/2 top-1/2 flex h-[min(82dvh,680px)] w-[calc(100vw-2rem)] max-w-[600px] -translate-x-1/2 -translate-y-1/2 flex-col gap-0 overflow-hidden rounded-2xl bg-white p-0 font-roboto shadow-2xl data-[size=default]:max-w-[600px]"
      >
        <AlertDialogHeader className="relative flex h-14 shrink-0 items-center justify-center border-b border-slate-200 px-4 text-center">
          <AlertDialogTitle className="text-base font-semibold">
            Comments
          </AlertDialogTitle>
          <AlertDialogCancel
            aria-label="Close comments"
            variant="ghost"
            size="icon"
            className="absolute left-3 top-3"
            onClick={()=>!isOpen}
          >
            <X className="size-5" />
          </AlertDialogCancel>
        </AlertDialogHeader>

        <div className="min-h-0 flex-1 overflow-y-auto px-5">
          <article className="flex gap-3 border-b border-slate-200 py-5">
            {avatar ? (
              <img
                src={avatar}
                alt=""
                className="size-11 shrink-0 rounded-full object-cover"
              />
            ) : (
              <FaUserCircle
                aria-hidden="true"
                className="size-11 shrink-0 text-slate-400"
              />
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 text-sm">
                <span className="font-semibold text-slate-900">{name}</span>
                <span className="text-slate-500">@{username}</span>
                {createdAt && (
                  <span className="text-slate-400">
                    · {formatCommentDate(createdAt)}
                  </span>
                )}
              </div>
              <p className="mt-1 whitespace-pre-line break-words text-[15px] leading-6 text-slate-800">
                {text}
              </p>
            </div>
          </article>

          {isFetching && comments.length === 0 && (
            <p className="py-6 text-center text-sm text-slate-500">
              Kommentlar yuklanmoqda...
            </p>
          )}
          {!isFetching && comments.length === 0 && (
            <p className="py-6 text-center text-sm text-slate-500">
              Hozircha komment yo'q. Birinchi bo'lib yozing!
            </p>
          )}

          <div className="space-y-4 py-4">
            {comments.map((comment) => (
              <article key={comment.id} className="flex gap-3">
                {comment.avatar ? (
                  <img
                    src={comment.avatar}
                    alt=""
                    className="size-9 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <FaUserCircle
                    aria-hidden="true"
                    className="size-9 shrink-0 text-slate-400"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-sm">
                    <span className="font-semibold text-slate-900">
                      {comment.name}
                    </span>
                    {comment.isVerified && (
                      <MdVerified
                        className="text-blue-500"
                        aria-label="Verified"
                      />
                    )}
                    <span className="text-slate-500">@{comment.username}</span>
                    {formatCommentDate(comment.createdAt) && (
                      <span className="text-slate-400">
                        · {formatCommentDate(comment.createdAt)}
                      </span>
                    )}
                  </div>
                  {comment.text && (
                    <p className="mt-1 whitespace-pre-line break-words text-[15px] leading-6 text-slate-800">
                      {comment.text}
                    </p>
                  )}
                  {comment.mediaUrl &&
                    (getMediaType(comment.mediaUrl) === "video" ? (
                      <video
                        src={comment.mediaUrl}
                        controls
                        className="mt-2 max-h-72 w-full rounded-xl bg-black object-contain"
                      />
                    ) : (
                      <img
                        src={comment.mediaUrl}
                        alt="Comment media"
                        className="mt-2 max-h-72 w-full rounded-xl object-contain"
                      />
                    ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="shrink-0 border-t border-slate-200 bg-white px-5 py-3">
          {mediaUrlValue && (
            <div className="relative mb-3 overflow-hidden rounded-xl border border-slate-200">
              {getMediaType(mediaUrlValue) === "video" ? (
                <video
                  src={mediaUrlValue}
                  controls
                  className="max-h-44 w-full bg-black object-contain"
                />
              ) : (
                <img
                  src={mediaUrlValue}
                  alt="Comment media preview"
                  className="max-h-44 w-full object-contain"
                />
              )}
              <button
                type="button"
                aria-label="Remove media"
                onClick={() => setMediaUrl("")}
                className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
              >
                <X className="size-4" />
              </button>
            </div>
          )}
          {isMediaFieldOpen && (
            <div className="mb-3">
              <label
                htmlFor={`comment-media-${postId}`}
                className="mb-1 block text-sm font-medium text-slate-600"
              >
                Rasm yoki video havolasi
              </label>
              <input
                ref={mediaUrlInputRef}
                id={`comment-media-${postId}`}
                type="url"
                value={mediaUrl}
                onChange={(event) => setMediaUrl(event.target.value)}
                placeholder="https://example.com/image.jpg"
                className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </div>
          )}
          {isEmojiPickerOpen && (
            <div className="relative mb-2">
              <EmojiPicker
                width="100%"
                height={320}
                previewConfig={{ showPreview: false }}
                onEmojiClick={handleEmojiSelect}
              />
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                aria-label="Choose emoji"
                aria-expanded={isEmojiPickerOpen}
                onClick={() => setIsEmojiPickerOpen((open) => !open)}
                className="flex size-9 items-center justify-center rounded-full text-sky-600 hover:bg-sky-50"
              >
                <Smile className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Add image or video URL"
                aria-expanded={isMediaFieldOpen}
                onClick={() => {
                  setIsMediaFieldOpen((open) => !open);
                  setIsEmojiPickerOpen(false);
                  requestAnimationFrame(() =>
                    mediaUrlInputRef.current?.focus(),
                  );
                }}
                className="flex size-9 items-center justify-center rounded-full text-sky-600 hover:bg-sky-50"
              >
                <ImagePlus className="size-5" />
              </button>
            </div>
            <textarea
              ref={textareaRef}
              aria-label="Write a comment"
              value={content}
              onChange={(event) => {
                setContent(event.target.value);
                resizeCommentInput();
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  handleCreateComment();
                }
              }}
              placeholder="Add a comment..."
              rows={1}
              className="comment-input-no-scrollbar max-h-24 min-h-11 min-w-0 flex-1 resize-none overflow-y-hidden rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky-500"
            />
            <Button
              type="button"
              size="icon"
              aria-label="Post comment"
              disabled={isLoading || !canPost}
              onClick={handleCreateComment}
              className="size-10 rounded-full bg-sky-500 text-white hover:bg-sky-600"
            >
              <Send className="size-4" />
            </Button>
          </div>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
