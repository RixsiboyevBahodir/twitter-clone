import { FaUserCircle } from "react-icons/fa";
import type { PostComment } from "../../../type/commentTypes";
import { MdVerified } from "react-icons/md";
import { HiOutlineDotsHorizontal } from "react-icons/hi";

interface CommentsProps {
  data: PostComment;
}

export default function Comments({ data }: CommentsProps) {
  console.log(data);
  const mediaUrl = data.media_url ?? data.mediaUrl;

  return (
    <div>
      <div className="flex gap-2 p-4 border-b">
        <FaUserCircle className="shrink-0 text-4xl" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <p className="text-[14px] font-semibold">{data.name}</p>
              {data.is_verified && (
                <MdVerified className="text-blue-500 text-[15px]" />
              )}

              <p className="font-light text-[13px]">@{data.username}</p>
              <p className="font-semibold text-gray-500">·</p>
              <p className="text-[13px] text-gray-500">
                {data?.created_at != null
                  ? new Date(data.created_at).toLocaleDateString()
                  : ""}
              </p>
            </div>
            <HiOutlineDotsHorizontal className="cursor-pointer" />
          </div>
          <p className="text-[14px] text-[#444] font-redaction">{data.text}</p>
          {mediaUrl && (
            <img
              src={mediaUrl}
              alt="Komment rasmi"
              className="mt-2 max-h-72 w-full rounded-xl object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}
