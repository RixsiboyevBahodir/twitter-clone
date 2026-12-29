export interface SearchUser {
  id: number;
  name: string;
  username: string;
  avatar: string | null;
  bio: string | null;
}

export interface SearchPost {
  id: number;
  user_id: number;
  text: string;
  media_url: string | null;
  media_type: string | null;
  created_at: string;
  name: string;
  username: string;
  avatar: string | null;
  is_verified: boolean;
}
