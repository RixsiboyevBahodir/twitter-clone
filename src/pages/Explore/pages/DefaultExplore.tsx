import { useTopPostsQuery } from "../../../apiSlice/posts/topPostsApi";
import Post from "../../../components/post/Post";

export default function DefaultExplore() {
  const { data } = useTopPostsQuery("month");
  return (
    <div>
      {data?.map((post) => (
        <Post post={post} key={post.id} />
      ))}
    </div>
  );
}
