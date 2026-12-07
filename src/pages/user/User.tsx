import { NavLink, Outlet, useParams } from "react-router-dom";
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

  const tabClassName = ({ isActive }: { isActive: boolean }) =>
    `flex-1 border-b-2 px-4 py-4 text-center font-medium transition-colors ${
      isActive
        ? "border-sky-500 text-black"
        : "border-transparent text-gray-500 hover:bg-gray-100"
    }`;

  if (validUserId === skipToken) return <NotFound />;
  if (isLoading) return <p>Loading user profile...</p>;
  if (isError) return <p>Failed to load user profile.</p>;
  if (!data) return <NotFound />;

  return (
    <div>
      <Profile userData={data} />
      <div className="flex justify-around items-center">
        <NavLink to={"posts"} className={tabClassName}>Posts</NavLink>
        <NavLink to={"reposts"} className={tabClassName}>Reposts</NavLink>
      </div>
      <Outlet />
    </div>
  );
}
