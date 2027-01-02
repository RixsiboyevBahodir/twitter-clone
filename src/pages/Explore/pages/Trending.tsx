import { Link } from "react-router-dom";
import { useHashtagsTrendingQuery } from "../../../apiSlice/hashtags/hashtagsTrendingApi";

export default function Trending() {
  const { data, isLoading } = useHashtagsTrendingQuery();

  if (isLoading) {
    return (
      <p className="p-6 text-center text-sm text-gray-500">
        Trendlar yuklanmoqda...
      </p>
    );
  }

  if (!data?.length) {
    return (
      <p className="p-6 text-center text-sm text-gray-500">
        Hozircha trendlar topilmadi.
      </p>
    );
  }

  return (
    <div aria-labelledby="trending-heading">
      <ol>
        {data.map((hashtag, index) => (
          <li key={hashtag.name}>
            <Link
              to={`/explore/trending/${encodeURIComponent(hashtag.name)}`}
              className="flex items-start gap-4 border-t px-4 py-4 transition-colors hover:bg-gray-50"
            >
              <span className="pt-1 text-sm text-gray-500">{index + 1}</span>
              <div className="min-w-0">
                <p className="font-bold text-gray-900">#{hashtag.name}</p>
                <p className="mt-1 text-sm text-gray-500">
                  {hashtag.posts_count} ta post
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
