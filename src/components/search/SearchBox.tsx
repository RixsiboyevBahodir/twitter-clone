import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { Input } from "../ui/input";
import { useLazySearchPostsQuery } from "../../apiSlice/search/searchPostsApi";
import { useLazySearchUsersQuery } from "../../apiSlice/search/searchUsersApi";

interface PropsSearch {
  searchType: "all" | "users" | "posts";
}

export default function SearchBox({ searchType }: PropsSearch) {
  const [search, setSearch] = useState("");
  const [searchUsers, { data: users }] = useLazySearchUsersQuery();
  const [searchPosts, { data: posts }] = useLazySearchPostsQuery();

  const handleSearch = (text: string) => {
    setSearch(text);
    if (!text.trim()) return;

    switch (searchType) {
      case "users":
        searchUsers(text);
        break;
      case "posts":
        searchPosts(text);
        break;
      case "all":
        searchUsers(text);
        searchPosts(text);
        break;
    }
  };

  return (
    <div className="relative">
      <IoSearchOutline
        aria-hidden="true"
        className="absolute left-3 top-1/2 -translate-y-1/2"
      />
      <Input
        value={search}
        onChange={(event) => handleSearch(event.target.value)}
        className="pl-9 py-5 rounded-3xl"
        placeholder="Search"
      />

      {search.trim() && (
        <div className="absolute top-full z-50 mt-2 max-h-[70vh] w-full overflow-y-auto rounded-2xl border bg-white py-2 shadow-lg">
          {users?.map((user) => (
            <Link
              key={user.id}
              to={`/user/${user.id}`}
              onClick={() => setSearch("")}
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100"
            >
              <FaUserCircle className="size-10 text-gray-500" />
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-gray-500">@{user.username}</p>
              </div>
            </Link>
          ))}

          {posts?.map((post) => (
            <Link
              key={post.id}
              to={`/posts/${post.id}`}
              onClick={() => setSearch("")}
              className="block px-4 py-2 hover:bg-gray-100"
            >
              <p className="text-sm text-gray-500">@{post.username}</p>
              <p>{post.text}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
