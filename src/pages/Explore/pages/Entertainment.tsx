import { useHashtagsPostQuery } from "../../../apiSlice/hashtags/hashtagsPostApi";
import HeadlineCard from "../components/HeadlineCard";

export default function Entertainment() {
  const { data, isLoading, isError } = useHashtagsPostQuery("Entertainment");

  return (
    <div>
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
          <HeadlineCard key={post.id} post={post} category="News" />
        ))
      ) : (
        <p className="p-4 text-center text-sm text-gray-500">
          Bu hashtag uchun postlar topilmadi.
        </p>
      )}
    </div>
  );
}
