import { BsThreeDots } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";
import { LuLogOut } from "react-icons/lu";
import { useLogoutMutation } from "../../apiSlice/auth/logoutApi";
import { useGetMyProfileQuery } from "../../apiSlice/user/profileApi";
import useAuthStore from "../../store/authLocalStorage";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

export default function SidebarUser() {
  const { data: user } = useGetMyProfileQuery();
  const [logoutRequest, { isLoading }] = useLogoutMutation();
  const { token, logout } = useAuthStore();

  const handleLogout = async () => {
    if (token) await logoutRequest(token.refresh_token);
    logout();
    window.location.href = "/auth/login";
  };

  return (
    <div className="absolute right-5 bottom-5 left-0 flex items-center gap-3">
      {user?.avatar ? (
        <img
          src={user.avatar}
          alt=""
          className="size-9 shrink-0 rounded-full object-cover"
        />
      ) : (
        <FaUserCircle className="shrink-0 text-4xl" />
      )}
      {user && (
        <div className="min-w-0">
          <p className="truncate font-medium text-[14px]">{user.name}</p>
          <p className="truncate text-[12px]">@{user.username}</p>
        </div>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Account options"
          disabled={isLoading}
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-gray-100 disabled:opacity-50"
        >
          <BsThreeDots />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" side="top" className="font-roboto">
          <DropdownMenuItem
            variant="destructive"
            onClick={handleLogout}
            className="cursor-pointer"
          >
            <LuLogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
