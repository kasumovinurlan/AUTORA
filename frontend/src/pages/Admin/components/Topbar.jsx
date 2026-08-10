import { FiSearch, FiBell, FiUser } from "react-icons/fi";

const Topbar = () => {
  return (
    <header className="h-20 bg-[#08111F]/80 backdrop-blur-xl border-b border-[#16263D] flex items-center justify-between px-8">

      {/* Left */}

      <div>
        <h2 className="text-2xl font-bold text-white">
          Admin Dashboard
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Welcome back, Administrator
        </p>
      </div>

      {/* Right */}

      <div className="flex items-center gap-5">

        {/* Search */}

        <div className="hidden lg:flex items-center gap-3 bg-[#0F1B2D] border border-[#1D3557] rounded-xl px-4 h-11 w-80">

          <FiSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-white w-full placeholder:text-gray-500"
          />

        </div>

        {/* Notification */}

        <button className="relative h-11 w-11 rounded-xl bg-[#0F1B2D] border border-[#1D3557] flex items-center justify-center text-white hover:border-cyan-400 transition">

          <FiBell size={20} />

          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400"></span>

        </button>

        {/* Profile */}

        <div className="flex items-center gap-3 bg-[#0F1B2D] border border-[#1D3557] rounded-xl px-4 py-2">

          <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-black">

            <FiUser />

          </div>

          <div className="hidden md:block">

            <h4 className="text-white text-sm font-semibold">
              Admin
            </h4>

            <p className="text-xs text-gray-400">
              Super Admin
            </p>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Topbar;