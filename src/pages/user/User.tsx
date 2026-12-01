import { useParams } from "react-router-dom";
import { useUserByIdQuery } from "../../apiSlice/user/userByIdApi";
import NotFound from "../notFound/NotFound";
import Profile from "../../components/Profile";

export default function User() {
  const { id } = useParams();
  const userId = Number(id);
  const { data, isLoading, isError } = useUserByIdQuery(userId);

  if (userId < 0) return <NotFound />;
  if (isLoading) return <p>Loading user profile...</p>;
  if (isError) return <p>Failed to load user profile.</p>;
  if (!data) return <NotFound />;

  return (
    <div>
      <Profile userData={data} />
    </div>
  );
}
