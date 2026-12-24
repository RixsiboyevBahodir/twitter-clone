import { useNotificationQuery } from "../../apiSlice/notification/notificationApi";
import NotificationsCard from "./components/NotificationsCard";

export default function Notifications() {
  const { data: notification } = useNotificationQuery();
  const notificationCount =
    notification?.filter((n) => !n.is_read).length ?? 0;

  console.log(notification)

  return (
    <div className="min-h-full">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white/90 px-5 py-4 backdrop-blur-md">
        <h1 className="text-xl font-bold tracking-tight text-gray-900">
          Notifications
        </h1>
        {notificationCount > 0 && (
          <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
            {notificationCount}
          </span>
        )}
      </div>
      {notification?.map((data) => (
        <NotificationsCard key={data.id} notification={data} />
      ))}
    </div>
  );
}
