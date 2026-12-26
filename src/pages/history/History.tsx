import { skipToken } from "@reduxjs/toolkit/query";
import { useSaveQuery } from "../../apiSlice/save/saveApi";
import Post from "../../components/post/Post";
import useAuthStore from "../../store/authLocalStorage";

export default function History() {
  const accessToken = useAuthStore((state) => state.token?.access_token);
  const { data, isLoading, isError } = useSaveQuery(
    accessToken ? undefined : skipToken,
  );

  if (isLoading) return <p className="p-4">Loading saved posts...</p>;
  if (isError) return <p className="p-4">Failed to load saved posts.</p>;
  if (!data?.length) return <p className="p-4">No saved posts yet.</p>;

  return (
    <div>
      {data.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}
