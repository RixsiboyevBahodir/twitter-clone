import { useParams } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";
import { useUserByIdQuery } from "../../apiSlice/user/userByIdApi";
import NotFound from "../notFound/NotFound";
import Profile from "../../components/Profile";

export default function User() {
  const { id } = useParams();
  const userId = Number(id);
  const validUserId =
    Number.isInteger(userId) && userId > 0 ? userId : skipToken;
  const { data, isLoading, isError } = useUserByIdQuery(validUserId);

  if (validUserId === skipToken) return <NotFound />;
  if (isLoading) return <p>Loading user profile...</p>;
  if (isError) return <p>Failed to load user profile.</p>;
  if (!data) return <NotFound />;

  return (
    <div>
      <Profile userData={data} />
    </div>
  );
}
