import { FaUserCircle } from "react-icons/fa";

type ChatAvatarProps = {
  avatar?: string | null;
  isOnline?: boolean;
};

export default function ChatAvatar({
  avatar,
  isOnline = false,
}: ChatAvatarProps) {
  return (
    <div className="relative size-12 shrink-0">
      {avatar ? (
        <img
          src={avatar}
          alt="user avatar"
          className="size-full rounded-full object-cover"
        />
      ) : (
        <FaUserCircle className="size-full text-slate-500" />
      )}
      {isOnline && (
        <span className="absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-white bg-green-500" />
      )}
    </div>
  );
}
