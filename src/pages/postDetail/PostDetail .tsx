import React from "react";
import { useParams } from "react-router-dom";
import { usePostByIdQuery } from "../../apiSlice/posts/postByIdApi";
import Post from "../../components/post/Post";
import { usePostCommentQuery } from "../../apiSlice/posts/postCommentApi";
import Comments from "./components/Comments";

export default function PostDetail() {
  const { postId } = useParams();
  const { data } = usePostByIdQuery(Number(postId));
  const {
    data: comments,
    isFetching: isLoadingComments,
    isError: hasCommentsError,
  } = usePostCommentQuery(Number(postId));

  return (
    <div>
      <div>{data && <Post post={data} />}</div>
        <Comments data={comments}/>
    </div>
  );
}
