import { useUserFollowersQuery } from "../../apiSlice/user/userFollowersApi";
import FollowCard from "../../components/FollowCard";
import { useParams } from "react-router-dom";

export default function Followers({ userId: propUserId }: { userId?: number }) {
  const { id } = useParams();
  const userId = propUserId ?? Number(id);

  const { data, isLoading, isError } = useUserFollowersQuery(userId);

  if (isLoading) return <p>Loading followers...</p>;
  if (isError) return <p>Failed to load followers.</p>;
  if (!data?.length) return <p>No followers yet.</p>;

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
        />
      ))}
    </div>
  );
}
