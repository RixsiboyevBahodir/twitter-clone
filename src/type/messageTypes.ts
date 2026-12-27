export interface Conversation {
  id: number;
  created_at: string;
  other_user_id: number;
  other_name: string;
  other_username: string;
  other_avatar: string | null;
  other_is_verified: boolean;
  other_joined_at: string;
  other_is_online: boolean;
  other_last_seen_at: string | null;
  last_message_id: number | null;
  last_message_sender_id: number | null;
  last_message_text: string | null;
  last_message_created_at: string | null;
  unread_count: number;
}

export interface Message {
  id: number;
  conversation_id: number;
  sender_id: number;
  text: string;
  is_read: boolean;
  read_at: string | null;
  created_at: string;
}

export interface OpenConversationRequest {
  user_id: number;
}

export interface SendMessageRequest {
  id: number;
  text: string;
}

export interface SendMessageResponse extends Message {
  recipient_id: number;
}

export interface DeleteMessageRequest {
  id: number;
  messageId: number;
}

export interface MarkAsReadResponse {
  updated_count: number;
  read_at: string | null;
}
