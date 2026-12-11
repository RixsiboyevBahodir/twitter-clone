import { useParams } from "react-router-dom";
import { usePostByIdQuery } from "../../apiSlice/posts/postByIdApi";
import Post from "../../components/post/Post";
import { usePostCommentQuery } from "../../apiSlice/posts/postCommentApi";
import type { PostComment } from "../../type/commentTypes";
import Comments from "./components/Comments";
import { usePostsViewMutation } from "../../apiSlice/posts/postsViewApi";
import { useEffect } from "react";

export default function PostDetail() {
  const { postId } = useParams();
  const { data } = usePostByIdQuery(postId!);
  const { data: comments } = usePostCommentQuery(postId!);
  const [postView] = usePostsViewMutation();
  const commentList: PostComment[] = Array.isArray(comments)
    ? comments
    : (comments?.comments ?? comments?.data ?? []);

  useEffect(() => {
      postView(postId!).unwrap()
  }, [postId]);

  return (
    <div>
      <div>{data && <Post post={data} />}</div>
      {commentList.map((comment) => (
        <Comments key={comment.id} data={comment} />
      ))}
    </div>
  );
}
