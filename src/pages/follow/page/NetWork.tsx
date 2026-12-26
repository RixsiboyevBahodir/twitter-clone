import { useRecommendationsFollowingQuery } from "../../../apiSlice/follow/recommendationsFollowingApi";
import FollowCard from "../../../components/FollowCard";

export default function NetWork() {
  const { data } = useRecommendationsFollowingQuery({ limit: 10 });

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
