import useAuthStore from "../../store/authLocalStorage";
import { useGetMyProfileQuery } from "../../apiSlice/user/profileApi";
import { skipToken } from "@reduxjs/toolkit/query";
import Profile from "../../components/Profile";

export default function MeProfile() {
  const accessToken = useAuthStore((state) => state.token?.access_token);
  const { data, isLoading, isError } = useGetMyProfileQuery(
    accessToken ? undefined : skipToken,
  );

  console.log(data);

  if (!accessToken) return <div>Please log in to view your profile.</div>;
  if (isLoading) return <div>Loading profile...</div>;
  if (isError || !data) return <div>Failed to load profile.</div>;

  return (
    <div>
      <Profile userData={data} isOwnProfile />
    </div>
  );
}
