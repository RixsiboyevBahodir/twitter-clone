import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import type { HashtagPost } from "../../../apiSlice/hashtags/hashtagsPostApi";

interface HeadlineCardProps {
  post: HashtagPost;
  category: string;
}

function getRelativeTime(dateString: string) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  const days = Math.round(
    (date.getTime() - Date.now()) / (1000 * 60 * 60 * 24),
  );
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(
    days,
    "day",
  );
}

export default function HeadlineCard({ post, category }: HeadlineCardProps) {
  const navigate = useNavigate();
  const handleCardClick = () => {
    navigate(`/posts/${post.id}`);
  };
  const stop = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) =>
    e.stopPropagation();
  const isVideo = post.media_type?.startsWith("video") ?? false;

  return (
    <div
      onClick={handleCardClick}
      className="flex min-h-32 items-center justify-between gap-4 border-b px-4 py-4 cursor-pointer hover:bg-gray-50"
    >
      <div className="min-w-0 flex-1">
        <Link
          to={`/posts/${post.id}`}
          className="line-clamp-2 text-[18px] font-bold leading-6 hover:underline"
        >
          {post.text}
        </Link>

        <div className="mt-2 flex items-center gap-2 text-sm">
          <Link
            to={`/user/${post.user_id}`}
            className="shrink-0"
            onClick={stop}
          >
            {post.avatar ? (
              <img
                src={post.avatar}
                alt=""
                className="size-7 rounded-full object-cover"
              />
            ) : (
              <FaUserCircle aria-hidden="true" className="text-[32px]" />
            )}
          </Link>
          <Link
            to={`/user/${post.user_id}`}
            className="flex flex-col"
            onClick={stop}
          >
            <p className="font-semibold">{post.name}</p>
            <p className="text-[13px] text-gray-700">@{post.username}</p>
          </Link>
          <span aria-hidden="true">·</span>
          <span>{getRelativeTime(post.created_at)}</span>
          <span>{category}</span>
        </div>
      </div>

      {post.media_url && (
        <Link
          to={`/posts/${post.id}`}
          className=" overflow-hidden rounded-2xl bg-[#16181c] sm:size-25"
        >
          {isVideo ? (
            <video
              src={post.media_url}
              muted
              playsInline
              preload="metadata"
              className="size-full object-cover"
            />
          ) : (
            <img
              src={post.media_url}
              alt=""
              className="size-full object-cover"
            />
          )}
        </Link>
      )}
    </div>
  );
}
