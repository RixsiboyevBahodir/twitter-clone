import { FaUserCircle } from "react-icons/fa";
import { MdVerified } from "react-icons/md";

type FollowCardProps = {
  avatar: string | null;
  name: string;
  username: string;
  bio?: string | null;
  isVerified: boolean;
  actionLabel?: string;
};

export default function FollowCard({
  avatar,
  name,
  username,
  bio,
  isVerified,
  actionLabel = "Follow",
}: FollowCardProps) {
  return (
    <div className="flex gap-2 px-4 py-3">
      {avatar ? (
        <img
          src={avatar}
          alt={name}
          className="size-12 shrink-0 rounded-full object-cover"
        />
      ) : (
        <FaUserCircle className="size-12 shrink-0 text-gray-700" />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <p className="truncate text-[16px] leading-5 font-bold">{name}</p>
              {isVerified && (
                <MdVerified className="shrink-0 text-lg text-sky-500" />
              )}
            </div>
            <p className="truncate text-[15px] text-gray-500">@{username}</p>
          </div>
          <button className="shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-black px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-gray-800">
            {actionLabel}
          </button>
        </div>
        <p className="mt-1 text-[15px] leading-6 wrap-break-word text-gray-900">
          {bio}
        </p>
      </div>
    </div>
  );
}
