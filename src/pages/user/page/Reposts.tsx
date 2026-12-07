import useAuthStore from "../../../store/authLocalStorage";
import { useUserRepostsQuery } from "../../../apiSlice/user/userRepostsApi";
import Post from "../../../components/post/Post";
import { useParams } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";

export default function Reposts() {
  const { id } = useParams();
  const authUserId = useAuthStore((state) => state.user?.id);
  const routeUserId = id ? Number(id) : authUserId;
  const userId =
    routeUserId && Number.isInteger(routeUserId) && routeUserId > 0
      ? routeUserId
      : skipToken;
  const { data, isLoading } = useUserRepostsQuery(userId);

  console.log(data)

  if (isLoading) return <p>Loading...</p>;
  return (
    <div>
      {data?.length
        ? data.map((post) => <Post key={post.repost_id} post={post} />)
        : data && <p className="p-4 text-center text-gray-500">No reposts yet.</p>}
    </div>
  );
}
