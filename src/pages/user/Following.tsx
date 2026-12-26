import { useUserFollowingQuery } from "../../apiSlice/user/userFollowingApi";
import FollowCard from "../../components/FollowCard";
import { useParams } from "react-router-dom";

export default function Following({ userId: propUserId }: { userId?: number }) {
  const { id } = useParams();
  const userId = propUserId ?? Number(id);

  const { data, isLoading, isError } = useUserFollowingQuery(userId);

  if (isLoading) return <p>Loading following...</p>;
  if (isError) return <p>Failed to load following.</p>;
  if (!data?.length) return <p>No following yet.</p>;

  return (
    <div>
      {data.map((user) => (
        <FollowCard
          key={user.id}
          avatar={user.avatar}
          name={user.name}
          username={user.username}
          bio={user.bio}
          isVerified={user.is_verified}
          actionLabel="Messenger"
        />
      ))}
    </div>
  );
}
