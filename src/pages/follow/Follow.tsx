import { NavLink, Outlet } from "react-router-dom";

export default function Follow() {
  const tabClassName = ({ isActive }: { isActive: boolean }) =>
    `flex-1 border-b-2 px-4 py-4 text-center font-medium transition-colors ${
      isActive
        ? "border-sky-500 text-black"
        : "border-transparent text-gray-500 hover:bg-gray-100"
    }`;

  return (
    <div>
      <nav className="flex border-b sticky top-0 bg-[#ffffffd7] backdrop-blur-sm">
        <NavLink to="recommendation" end className={tabClassName}>
          Recommendation
        </NavLink>
        <NavLink to="networking" end className={tabClassName}>
          Networking
        </NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
