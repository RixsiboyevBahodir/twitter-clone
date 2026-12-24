import { FaRegComment } from "react-icons/fa";
import { IoCheckmarkDoneOutline, IoCheckmarkOutline } from "react-icons/io5";
import type { Notifications } from "../../../type/notificationTypes";
import { LuRepeat2 } from "react-icons/lu";
import { FiHeart, FiUserPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useNotificationReadMutation } from "../../../apiSlice/notification/notificationReadApi";

export default function NotificationsCard({
  notification,
}: {
  notification: Notifications;
}) {
  const navigate = useNavigate();
  const [notificationRead] = useNotificationReadMutation();
  const createdAt = new Date(notification.created_at);

  const handleClick = () => {
    if (!notification.is_read) {
      notificationRead(notification.id);
    }

    if (notification.type === "follow") {
      navigate(`/user/${notification.sender_id}`);
    } else if (notification.post_id) {
      navigate(`/posts/${notification.post_id}`);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="p-4 flex items-center justify-between border-b hover:bg-gray-50 cursor-pointer"
    >
      <div className="flex items-center gap-5">
        {notification.type === "comment" && (
          <FaRegComment className="text-xl" />
        )}
        {notification.type === "repost" && (
          <LuRepeat2 className="text-[23px]" />
        )}
        {notification.type === "like" && <FiHeart className="text-xl" />}
        {notification.type === "follow" && <FiUserPlus className="text-2xl" />}
        <p className="text-[17px] text-gray-700">
          {createdAt.toLocaleDateString()}
        </p>
        <p className="font-semibold text-[16px]">
          <span>@{notification.sender_username}</span>{" "}
          {notification.type === "comment" && "commented on your post."}
          {notification.type === "repost" && "reposted your post."}
          {notification.type === "like" && "liked your post."}
          {notification.type === "follow" && "started following you."}
        </p>
      </div>
      {notification.is_read ? (
        <IoCheckmarkDoneOutline className="box-content rounded-full border border-black p-0.5 text-[14px]" />
      ) : (
        <IoCheckmarkOutline className="box-content rounded-full border border-black p-0.5 text-[14px]" />
      )}
    </div>
  );
}
