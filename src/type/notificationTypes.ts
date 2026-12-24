export interface Notifications {
  created_at: string;
  id: number;
  is_read: boolean;
  post_id: number;
  post_text: string;
  sender_avatar: string | null;
  sender_id: number;
  sender_username: string;
  type: string;
}

export interface NotificationCountResponse {
  unread_count: number;
}
