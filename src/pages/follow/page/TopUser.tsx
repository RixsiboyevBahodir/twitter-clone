import { useRecommendationsTopUserQuery } from "../../../apiSlice/follow/recommendationsTopUsersApi";
import FollowCard from "../../../components/FollowCard";

export default function TopUser() {
  const { data } = useRecommendationsTopUserQuery({
    period: "month",
    limit: 10,
  });

  return (
    <div>
      {data?.map((user) => (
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
