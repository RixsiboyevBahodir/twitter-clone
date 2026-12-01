import { skipToken } from "@reduxjs/toolkit/query";
import { useGetPostsQuery } from "../../../../apiSlice/posts/postsApi";
import Post from "../../../../components/post/Post";
import useAuthStore from "../../../../store/authLocalStorage";

export default function Foryou() {
  const accessToken = useAuthStore((state) => state.token?.access_token);
  const { data, isLoading, isError } = useGetPostsQuery(
    accessToken ? undefined : skipToken,
  );

  if (!accessToken) return <p className="p-4">Log in to view posts.</p>;
  if (isLoading) return <p className="p-4">Loading posts...</p>;
  if (isError) return <p className="p-4">Failed to load posts.</p>;

  return (
    <div>
      {data?.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}
