import { useState } from "react";
import { Toast } from "@base-ui/react";
import { skipToken } from "@reduxjs/toolkit/query";
import { FaUserCircle } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useOpenConversationMutation } from "../../../apiSlice/directMessages/openConversationApi";
import { useSearchUsersQuery } from "../../../apiSlice/search/searchUsersApi";
import { useUserFollowingQuery } from "../../../apiSlice/user/userFollowingApi";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../components/ui/dialog";
import { Input } from "../../../components/ui/input";
import useAuthStore from "../../../store/authLocalStorage";

function NewChatUsers() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const toastManager = Toast.useToastManager();
  const userId = useAuthStore((state) => state.user?.id);
  const [openConversation, { isLoading: isOpening }] =
    useOpenConversationMutation();

  const query = search.trim();
  const following = useUserFollowingQuery(userId ?? skipToken);
  const found = useSearchUsersQuery(query || skipToken);
  const { currentData, isFetching, isError } = query ? found : following;
  const users = currentData?.filter((user) => user.id !== userId);

  let emptyText = query ? "No users found." : "No following yet.";
  if (isFetching) emptyText = "Loading...";
  else if (isError) emptyText = "Failed to load users.";

  const handleMessage = async (selectedUserId: number) => {
    try {
      const conversation = await openConversation({
        user_id: selectedUserId,
      }).unwrap();
      navigate(`/chat/${conversation.id}`);
    } catch {
      toastManager.add({ title: "Chat ochilmadi", type: "error" });
    }
  };

  return (
    <>
      <div className="relative">
        <IoSearchOutline
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="rounded-3xl bg-gray-100 py-5 pl-9"
          placeholder="Search people"
          aria-label="Search people"
        />
      </div>

      <div className="-mx-4 h-80 overflow-y-auto">
        {!query && (
          <p className="px-4 pb-2 text-[15px] font-bold">Following</p>
        )}
        {users?.map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100"
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                alt=""
                className="size-10 shrink-0 rounded-full object-cover"
              />
            ) : (
              <FaUserCircle className="size-10 shrink-0 text-gray-500" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold">{user.name}</p>
              <p className="truncate text-sm text-gray-500">@{user.username}</p>
            </div>
            <button
              type="button"
              aria-label={`Message ${user.name}`}
              disabled={isOpening}
              onClick={() => handleMessage(user.id)}
              className="shrink-0 cursor-pointer rounded-full bg-sky-500 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-sky-600 disabled:cursor-default disabled:opacity-50"
            >
              Message
            </button>
          </div>
        ))}
        {!users?.length && (
          <p className="px-4 py-2 text-gray-500">{emptyText}</p>
        )}
      </div>
    </>
  );
}

export default function NewChatModal() {
  return (
    <Dialog>
      <DialogTrigger className="mt-6 cursor-pointer rounded-full bg-sky-500 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-sky-600">
        New chat
      </DialogTrigger>
      <DialogContent className="font-roboto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">New chat</DialogTitle>
        </DialogHeader>
        <NewChatUsers />
      </DialogContent>
    </Dialog>
  );
}
