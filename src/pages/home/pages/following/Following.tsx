import { useFollowingPostsQuery } from "../../../../apiSlice/posts/followingPostsApi";
import Post from "../../../../components/post/Post";

export default function Following() {
  const { data, isLoading, isError } = useFollowingPostsQuery();

  if (isLoading) return <p>Loading posts...</p>;
  if (isError) return <p>Error...</p>;

  return (
    <div>
      <p className="text-center text-blue-500 py-4 border-b font-normal">
        {`Show ${data?.length ?? "impossible"} posts`}
      </p>
      <div>
        {data?.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
