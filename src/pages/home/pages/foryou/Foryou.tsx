import { useGetPostsQuery } from "../../../../apiSlice/posts/postsApi";
import Post from "../../../../components/post/Post";

export default function Foryou() {
  const { data, isLoading, isError } = useGetPostsQuery();

  console.log(data)

  if (isLoading) return <p className="p-4">Loading posts...</p>;
  if (isError) return <p className="p-4">Failed to load posts.</p>;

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
