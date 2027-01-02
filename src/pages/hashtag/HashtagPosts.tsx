import { useParams } from "react-router-dom";
import { useHashtagsPostQuery } from "../../apiSlice/hashtags/hashtagsPostApi";
import HeadlineCard from "../Explore/components/HeadlineCard";

export default function HashtagPosts() {
  const { tag = "" } = useParams();
  const { data, isLoading, isError } = useHashtagsPostQuery(tag);

  return (
    <div>
      <h1 className="border-b px-4 py-3 text-xl font-bold wrap-anywhere">
        #{tag}
      </h1>
      {isLoading ? (
        <p className="p-4 text-center text-sm text-gray-500">
          Postlar yuklanmoqda...
        </p>
      ) : isError ? (
        <p className="p-4 text-center text-sm text-red-600">
          Postlarni yuklashda xatolik yuz berdi.
        </p>
      ) : data?.length ? (
        data.map((post) => (
          <HeadlineCard key={post.id} post={post} category={`#${tag}`} />
        ))
      ) : (
        <p className="p-4 text-center text-sm text-gray-500">
          Bu hashtag uchun postlar topilmadi.
        </p>
      )}
    </div>
  );
}
