import { useRecommendationsFollowingQuery } from "../../apiSlice/follow/recommendationsFollowingApi";
import { useRecommendationsTopUserQuery } from "../../apiSlice/follow/recommendationsTopUsersApi";

export default function Follow() {
  const { data: topUser } = useRecommendationsTopUserQuery();
  const { data: netWork } = useRecommendationsFollowingQuery({ limit: 10 });
  console.log("topUser", topUser?.length, topUser);
  console.log("netWork", netWork?.length, netWork);

  return <div>Follow</div>;
}
