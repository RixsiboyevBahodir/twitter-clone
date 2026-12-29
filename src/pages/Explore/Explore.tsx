import SearchBox from "../../components/search/SearchBox";
import { NavLink, Outlet } from "react-router-dom";

const navLinkStyle = ({ isActive }: { isActive: boolean }) => {
  return `flex items-center gap-5 p-2 ${isActive ? "border-b-2 border-blue-500" : "border-b-2 border-white transition-all duration-200"}`;
};

export default function Explore() {
  return (
    <div>
      <div className="p-4 pb-0 border-b">
        <SearchBox searchType="all" />
        <div className="flex justify-between pt-4 ">
          <NavLink to={"explore"} className={navLinkStyle}>
            Explore
          </NavLink>
          <NavLink to={"trending"} className={navLinkStyle}>
            Trending
          </NavLink>
          <NavLink to={"news"} className={navLinkStyle}>
            News
          </NavLink>
          <NavLink to={"sports"} className={navLinkStyle}>
            Sports
          </NavLink>
          <NavLink to={"entertainment"} className={navLinkStyle}>
            Entertainment
          </NavLink>
        </div>
      </div>
      <Outlet/>
    </div>
  );
}
