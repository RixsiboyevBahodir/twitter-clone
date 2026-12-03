import { useUserFollowersQuery } from "../../apiSlice/user/userFollowersApi";
import UserCard from "./UserCard";
import { useParams } from "react-router-dom";

export default function Followers({ userId: propUserId }: { userId?: number }) {
  const { id } = useParams();
  const userId = propUserId ?? Number(id);

  const { data, isLoading, isError } = useUserFollowersQuery(userId);

  if (isLoading) return <p>Loading followers...</p>;
  if (isError) return <p>Failed to load followers.</p>;
  if (!data?.length) return <p>No followers yet.</p>;

  return (
    <div className="p-4">
      {data.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
