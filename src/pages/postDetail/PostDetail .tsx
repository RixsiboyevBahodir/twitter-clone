import { useParams } from "react-router-dom";
import { usePostByIdQuery } from "../../apiSlice/posts/postByIdApi";
import Post from "../../components/post/Post";
import { usePostCommentQuery } from "../../apiSlice/posts/postCommentApi";
import type { PostComment } from "../../type/commentTypes";
import Comments from "./components/Comments";

export default function PostDetail() {
  const { postId } = useParams();
  const { data } = usePostByIdQuery(Number(postId));
  const { data: comments } = usePostCommentQuery(Number(postId));
  const commentList: PostComment[] = Array.isArray(comments)
    ? comments
    : comments?.comments ?? comments?.data ?? [];

  return (
    <div>
      <div>{data && <Post post={data} />}</div>
      {commentList.map((comment) => (
        <Comments
          key={comment.id}
          data={comment}
        />
      ))}
    </div>
  );
}
