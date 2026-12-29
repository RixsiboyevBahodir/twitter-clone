import SearchBox from "../search/SearchBox";
import PremiumWidget from "../ui/widgets/PremiumWidget";
import TodayNews from "../ui/widgets/TodayNews";
import WhoToFollow from "../ui/widgets/WhoToFollow";

export default function RightSidebar() {
  return (
    <div className="w-[30%] shrink-0 py-4 pl-5 flex flex-col gap-4">
      <SearchBox searchType="all" />
     <PremiumWidget/>
     <TodayNews/>
     <WhoToFollow/>
    </div>
  );
}
