import { FaUserCircle } from "react-icons/fa";
import type { PostsCommentResponse } from "../../../type/commentTypes";
import { MdVerified } from "react-icons/md";
import { HiOutlineDotsHorizontal } from "react-icons/hi";

interface CommentsProps {
  data?: PostsCommentResponse;
}

export default function Comments({ data }: CommentsProps) {
  const comment = Array.isArray(data) ? data : [data];

  return (
    <div>
      <p className="text-center border-b py-2 font-medium tracking-wide">
        Comment {comment?.length}
      </p>
      <div className="flex gap-2 p-4">
        <FaUserCircle className="shrink-0 text-4xl" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <p className="text-[14px] font-semibold">Ali</p>
            <MdVerified className="text-blue-500 text-[15px]"/>
            <p className="font-light text-[13px]">@ali</p>
          </div>
          <p className="text-[14px] text-[#444] font-redaction">Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut omnis iste magnam atque. Porro corrupti numquam, commodi ipsa maiores dolores sed culpa labore, voluptate odit dolorum magni delectus pariatur perspiciatis.</p>
        </div>
      </div>
    </div>
  );
}
