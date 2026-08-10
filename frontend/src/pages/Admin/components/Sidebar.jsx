import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiBox,
  FiLayers,
  FiLogOut,
} from "react-icons/fi";

const links = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: <FiGrid size={20} />,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: <FiBox size={20} />,
  },
];

const Sidebar = () => {
  return (
    <aside className="w-72 h-screen bg-[#08111F] border-r border-[#16263D] flex flex-col fixed left-0 top-0">

      {/* Logo */}

      <div className="h-20 flex items-center justify-center border-b border-[#16263D]">

        <h1 className="text-3xl font-black tracking-[6px] text-white">
          AUTO
          <span className="text-cyan-400">RA</span>
        </h1>

      </div>

      {/* Menu */}

      <div className="flex-1 p-5 space-y-3">

        {links.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
              `flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 ${
                isActive
                  ? "bg-cyan-500 text-black font-semibold"
                  : "text-gray-300 hover:bg-[#0F1B2D] hover:text-cyan-400"
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}

      </div>

      {/* Logout */}

      <div className="p-5 border-t border-[#16263D]">

        <button className="w-full flex items-center justify-center gap-3 rounded-xl bg-red-500 py-3 text-white hover:bg-red-600 transition">

          <FiLogOut />

          Logout

        </button>

      </div>

    </aside>
  );
};

export default Sidebar;