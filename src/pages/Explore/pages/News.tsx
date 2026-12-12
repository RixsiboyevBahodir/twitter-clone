import { useHashtagsPostQuery } from "../../../apiSlice/search/hashtagsPostApi";
import HeadlineCard from "../components/HeadlineCard";

export default function News() {
  const { data, isLoading, isError } = useHashtagsPostQuery("News");
  return (
    <section aria-label="News hashtag postlari">
      {isLoading ? (
        <p role="status" className="p-4 text-center text-sm text-gray-500">
          Postlar yuklanmoqda...
        </p>
      ) : isError ? (
        <p role="alert" className="p-4 text-center text-sm text-red-600">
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
    </section>
  );
}
