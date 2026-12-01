import { FaUserCircle } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { IoCalendarOutline } from "react-icons/io5";
import { Link, NavLink, Outlet } from "react-router-dom";
import { ProfileModal } from "../pages/profile/components/ProfileModal";
import type {
  UserByIdResponse,
  UserProfileResponse,
} from "../type/userTypes";

const UZ_MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentabr",
  "oktabr",
  "noyabr",
  "dekabr",
];

type ProfileProps =
  | { userData?: UserProfileResponse; isOwnProfile: true }
  | { userData?: UserByIdResponse; isOwnProfile?: false };

export default function Profile(props: ProfileProps) {
  const { userData } = props;
  let createdData = "";
  if (userData?.created_at) {
    const createdAt = new Date(userData.created_at);
    const month = UZ_MONTHS[createdAt.getMonth()];
    if (!Number.isNaN(createdAt.getTime()) && month) {
      createdData = `${createdAt.getFullYear()}-yil ${createdAt.getDate()}-${month}`;
    }
  }

  const tabClassName = ({ isActive }: { isActive: boolean }) =>
    `flex-1 border-b-2 px-4 py-4 text-center font-medium transition-colors ${
      isActive
        ? "border-sky-500 text-black"
        : "border-transparent text-gray-500 hover:bg-gray-100"
    }`;

  return (
    <div>
      <div>
        <div className="py-2 pl-10">
          <div className="flex items-center gap-2">
            <p className="text-xl font-semibold">{userData?.name}</p>
            {userData?.is_verified ? (
              <MdVerified className="text-blue-500 text-xl" />
            ) : (
              ""
            )}
          </div>
          <p className="text-gray-600 text-[15px]">
            {userData?.posts_count} posts
          </p>
        </div>
        <div className="bg-gray-400 w-full h-50 relative p-4">
          <FaUserCircle className="text-[150px]  text-gray-700 border-3 absolute -bottom-15 border-white rounded-[50%]" />
          {props.isOwnProfile && <ProfileModal profile={props.userData} />}
        </div>
        <div className="p-4">
          <div className="pt-15 flex items-center gap-7">
            <p className="text-[20px] font-semibold text-black">
              {userData?.name}
            </p>
            {props.isOwnProfile && (
              <button className="flex items-center gap-1 border border-gray-400 px-3 rounded-2xl font-medium cursor-pointer">
                <MdVerified className="text-blue-500" /> Get verified
              </button>
            )}
          </div>
          <p className="text-[15px] text-gray-600 pb-1">
            @{userData?.username}
          </p>
          <p className="py-1 font-semibold">{userData?.bio}</p>
          <div className="flex items-center gap-2 pb-3 py-2">
            <IoCalendarOutline />
            <p className="text-[15px] text-gray-600">{createdData}</p>
          </div>
          <div className="flex gap-7">
            {props.isOwnProfile ? (
              <>
                <Link
                  to={"/profile/following"}
                  className="decoration-1 hover:underline text-gray-600 text-[14px]"
                >
                  {userData?.following_count} Following
                </Link>
                <Link
                  to={"/profile/followers"}
                  className="decoration-1 hover:underline text-gray-600 text-[14px]"
                >
                  {userData?.followers_count} Followers
                </Link>
              </>
            ) : (
              <>
                <span className="text-gray-600 text-[14px]">
                  {userData?.following_count ?? 0} Following
                </span>
                <span className="text-gray-600 text-[14px]">
                  {userData?.followers_count ?? 0} Followers
                </span>
              </>
            )}
          </div>
        </div>
      </div>
      {props.isOwnProfile && (
        <>
          <div className="flex items-center justify-around">
            <NavLink to={"posts"} end className={tabClassName}>
              Posts
            </NavLink>
            <NavLink to={"reposts"} end className={tabClassName}>
              Reposts
            </NavLink>
          </div>
          <div>
            <Outlet />
          </div>
        </>
      )}
    </div>
  );
}
