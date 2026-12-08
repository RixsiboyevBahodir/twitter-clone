export interface PostComment {
  id?: number | string;
  name?: string;
  full_name?: string;
  username?: string;
  user_name?: string;
  avatar?: string | null;
  profile_picture?: string | null;
  text?: string;
  content?: string;
  comment?: string;
  media_url?: string | null;
  mediaUrl?: string | null;
  created_at?: string | null;
  createdAt?: string | null;
  is_verified?: boolean;
  user?: {
    name?: string;
    username?: string;
    avatar?: string | null;
    is_verified?: boolean;
  };
}

export type PostsCommentResponse =
  | PostComment[]
  | {
      comments?: PostComment[];
      data?: PostComment[];
    };
