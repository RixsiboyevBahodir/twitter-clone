import { useNotificationQuery } from "../../apiSlice/notification/notificationApi";
import { useNotificationCountQuery } from "../../apiSlice/notification/notificationCountApi";

export default function Notifications() {
  const { data: notification } = useNotificationQuery();
  const { data: notificationCount } = useNotificationCountQuery();
  console.log("notification-count",notificationCount);
  console.log("notification", notification);
  return <div>Notifications</div>;
}
