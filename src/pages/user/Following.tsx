import { useUserFollowingQuery } from "../../apiSlice/user/userFollowingApi";
import UserCard from "./UserCard";
import { useParams } from "react-router-dom";

export default function Following({ userId: propUserId }: { userId?: number }) {
  const { id } = useParams();
  const userId = propUserId ?? Number(id);

  const { data, isLoading, isError } = useUserFollowingQuery(userId);

  if (isLoading) return <p>Loading following...</p>;
  if (isError) return <p>Failed to load following.</p>;
  if (!data?.length) return <p>No following yet.</p>;

  return (
    <div className="p-4">
      {data.map((user) => (
        <UserCard key={user.id} user={user} actionLabel="Messenger" />
      ))}
    </div>
  );
}
