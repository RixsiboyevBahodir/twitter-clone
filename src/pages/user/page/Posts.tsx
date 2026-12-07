import { useUserPostsQuery } from "../../../apiSlice/user/userPostsAPI";
import Post from "../../../components/post/Post";
import { useParams } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";
import useAuthStore from "../../../store/authLocalStorage";

export default function Posts() {
  const { id } = useParams();
  const authUserId = useAuthStore((state) => state.user?.id);
  const routeUserId = id ? Number(id) : authUserId;
  const userId =
    routeUserId && Number.isInteger(routeUserId) && routeUserId > 0
      ? routeUserId
      : skipToken;
  const { data, isLoading } = useUserPostsQuery(userId);
  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      {data?.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}
