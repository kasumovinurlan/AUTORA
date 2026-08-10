import { Link } from "react-router-dom";
import { FiSearch, FiHeart, FiUser } from "react-icons/fi";

function Navbar() {
  return (
        <header className="fixed top-0 left-0 z-50 w-full border-b border-transparent">
          <div className="mx-auto flex h-[90px] max-w-[1400px] items-center justify-between px-8">

        <Link
  to="/"
  className="select-none text-[34px] font-black tracking-[0.22em] text-white transition duration-300 hover:text-[#00E5FF]"
>
  AUTORA
</Link>

        <nav className="flex items-center gap-12">

          <Link
            to="/"
            className="relative text-[13px] font-semibold tracking-[0.18em] text-[#8A9CB2] transition-all duration-300 hover:text-white after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#00E5FF] after:transition-all after:duration-300 hover:after:w-full"
          >
            HOME
          </Link>

          <Link
            to="/shop"
            className="relative text-[13px] font-semibold tracking-[0.18em] text-[#8A9CB2] transition-all duration-300 hover:text-white after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#00E5FF] after:transition-all after:duration-300 hover:after:w-full"
          >
            SHOP
          </Link>

          <Link
            to="/collections"
            className="relative text-[13px] font-semibold tracking-[0.18em] text-[#8A9CB2] transition-all duration-300 hover:text-white after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#00E5FF] after:transition-all after:duration-300 hover:after:w-full"
          >
            COLLECTIONS
          </Link>

          <Link
            to="/brands"
            className="relative text-[13px] font-semibold tracking-[0.18em] text-[#8A9CB2] transition-all duration-300 hover:text-white after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#00E5FF] after:transition-all after:duration-300 hover:after:w-full"
          >
            BRANDS
          </Link>

          <Link
            to="/contact"
            className="relative text-[13px] font-semibold tracking-[0.18em] text-[#8A9CB2] transition-all duration-300 hover:text-white after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-[#00E5FF] after:transition-all after:duration-300 hover:after:w-full"
          >
            CONTACT
          </Link>

        </nav>

        <div className="flex items-center gap-6">

          <button className="text-[21px] text-[#8A9CB2] transition-all duration-300 hover:-translate-y-1 hover:text-[#00E5FF]">
            <FiSearch />
          </button>

          <button className="text-[21px] text-[#8A9CB2] transition-all duration-300 hover:-translate-y-1 hover:text-[#00E5FF]">
            <FiHeart />
          </button>

          <button className="text-[21px] text-[#8A9CB2] transition-all duration-300 hover:-translate-y-1 hover:text-[#00E5FF]">
            <FiUser />
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;