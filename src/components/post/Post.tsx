import { FaHeart, FaRegBookmark, FaUserCircle } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { LuRepeat2 } from "react-icons/lu";
import { MdBarChart, MdVerified } from "react-icons/md";
import { RiShare2Line } from "react-icons/ri";
import type { PostCardData } from "../../apiSlice/posts/postsApi";
import PostDropdownMenu from "./PostDropdownMenu";
import { usePostsUnlikeMutation } from "../../apiSlice/posts/postsUnlikeApi";
import { usePostsLikeMutation } from "../../apiSlice/posts/postsLikeApi";
import { usePostsLikesGetQuery } from "../../apiSlice/posts/postsLikesGetApi";
import useAuthStore from "../../store/authLocalStorage";
import { usePostsRepostGetQuery } from "../../apiSlice/posts/postsRepostGetApi";
import { usePostsRepostMutation } from "../../apiSlice/posts/postsRepostApi";
import { usePostsUnrepostMutation } from "../../apiSlice/posts/postsUnrepostApi";
import { BiRepeat } from "react-icons/bi";
import PostCommentDropdown from "./PostCommentDropdown";
import { Link, useNavigate } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";
import { useSaveQuery } from "../../apiSlice/save/saveApi";
import { useSavePostByIdMutation } from "../../apiSlice/save/savePostByIdApi";
import { useSavePostDeleteByIdMutation } from "../../apiSlice/save/savePostDeleteByIdApi";
import type { MouseEvent } from "react";

interface IPostProps {
  post: PostCardData & { created_at?: string };
}

export default function Post({ post }: IPostProps) {
  const navigate = useNavigate();
  const isVideo = post.media_type?.startsWith("video") ?? false;
  const user = useAuthStore((state) => state.user);

  const [postUnlikeId, { isLoading: isUnliking }] = usePostsUnlikeMutation();
  const [postLikeId, { isLoading: isLiking }] = usePostsLikeMutation();
  const {
    data: likes,
    isFetching: isFetchingLikes,
    refetch: refetchLike,
  } = usePostsLikesGetQuery(post.id);
  const isLiked = user?.username
    ? (likes?.usernames.includes(user?.username) ?? false)
    : false;

  const [postRepostId, { isLoading: isReposting }] = usePostsRepostMutation();
  const [postUnrepost, { isLoading: isUnrepost }] = usePostsUnrepostMutation();
  const {
    data: reposts,
    isFetching: isFetchingRepost,
    refetch: refetchReposts,
  } = usePostsRepostGetQuery(post.id);

  const isReposts = user?.username
    ? (reposts?.usernames.includes(user?.username) ?? false)
    : false;

  const [savePost, { isLoading: isSaving }] = useSavePostByIdMutation();
  const [unsavePost, { isLoading: isUnsaving }] =
    useSavePostDeleteByIdMutation();
  const { data: savedPosts, isFetching: isFetchingSaved } = useSaveQuery(
    user ? undefined : skipToken,
  );
  const isSaved = savedPosts?.some((saved) => saved.id === post.id) ?? false;

  const handleCardClick = () => {
    navigate(`/posts/${post.id}`);
  };
  const stop = (e: MouseEvent<HTMLElement>) => e.stopPropagation();

  const handleLike = async () => {
    try {
      if (isLiked) {
        await postUnlikeId(post.id).unwrap();
      } else {
        await postLikeId(post.id).unwrap();
      }
      await refetchLike();
    } catch (error) {
      console.error(error);
    }
  };

  const handleRepost = async () => {
    try {
      if (isReposts) {
        await postUnrepost(post.id).unwrap();
      } else {
        await postRepostId(post.id).unwrap();
      }
      await refetchReposts();
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = async () => {
    try {
      if (isSaved) {
        await unsavePost(post.id).unwrap();
      } else {
        await savePost(post.id).unwrap();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="flex gap-2 p-4 border-b hover:bg-gray-50 transition-all duration-200 cursor-pointer"
    >
      <Link to={`/user/${post.user_id}`} onClick={stop}>
        {post.avatar ? (
          <img
            src={post.avatar}
            alt=""
            className="size-10 shrink-0 rounded-full object-cover"
          />
        ) : (
          <FaUserCircle className="shrink-0 text-4xl" />
        )}
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between w-full">
          <Link to={`/user/${post.user_id}`} onClick={stop}>
            <div className="flex items-center gap-1">
              <p className="text-[14px] font-semibold">{post.name}</p>
              {post.is_verified ? (
                <MdVerified className="text-blue-500 text-[15px]" />
              ) : null}
              <p className="font-light text-[13px]">@{post.username}</p>
            </div>
          </Link>
          <div onClick={stop}>
            <PostDropdownMenu
              postId={post.id}
              userId={post.user_id}
              username={post.username}
            />
          </div>
        </div>
        <p className="text-[14px] text-[#444] font-redaction">
          {post.text}
        </p>
        {post.media_url &&
          (isVideo ? (
            <video
              src={post.media_url}
              controls
              onClick={stop}
              className="mt-2 max-h-96 w-full rounded-2xl bg-black object-contain"
            />
          ) : (
            <img
              src={post.media_url}
              alt={`Post by ${post.username}`}
              className="mt-2 w-full rounded-xl border-2 border-gray-500 object-cover"
            />
          ))}
        <div className="flex justify-between pt-3 text-[#444]">
          <div onClick={stop}>
            <PostCommentDropdown
              postId={post.id}
              count={post.comments_count}
              avatar={post.avatar ?? ""}
              username={post.username}
              name={post.name}
              text={post.text}
              createdAt={post.created_at}
            />
          </div>
          <button
            className="flex items-center gap-2 hover:text-green-500 cursor-pointer transition-all duration-200"
            onClick={(e) => {
              stop(e);
              handleRepost();
            }}
            disabled={
              !user?.username || isFetchingRepost || isReposting || isUnrepost
            }
          >
            {isReposts ? (
              <BiRepeat className="text-[19px] text-green-500" />
            ) : (
              <LuRepeat2 className="text-[19px]" />
            )}
            <span className="text-[13px]">
              {reposts?.reposts_count ?? post.reposts_count}
            </span>
          </button>
          <button
            className="flex items-center gap-2 hover:text-red-500 cursor-pointer transition-all duration-200"
            onClick={(e) => {
              stop(e);
              handleLike();
            }}
            disabled={
              !user?.username || isFetchingLikes || isUnliking || isLiking
            }
          >
            {isLiked ? (
              <FaHeart className="text-red-600 text-[16px]" />
            ) : (
              <FiHeart className="text-[16px]" />
            )}
            <span className="text-[13px]">{post.likes_count}</span>
          </button>
          <button
            onClick={stop}
            className="flex items-center gap-2 hover:text-blue-500 cursor-pointer transition-all duration-200"
          >
            <MdBarChart className="text-[17px]" />
            <span className="text-[13px]">{post.views_count}</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                stop(e);
                handleSave();
              }}
              disabled={!user || isFetchingSaved || isSaving || isUnsaving}
              className="hover:text-blue-500 cursor-pointer transition-all duration-200"
            >
              {isSaved ? (
                <FaBookmark className="text-blue-500 text-[16px]" />
              ) : (
                <FaRegBookmark className="text-[16px]" />
              )}
            </button>
            <button
              onClick={stop}
              className="hover:text-blue-500 cursor-pointer transition-all duration-200"
            >
              <RiShare2Line className="text-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
