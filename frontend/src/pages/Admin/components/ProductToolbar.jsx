import { Search, Plus } from "lucide-react";
import { Link } from "react-router-dom";

const ProductToolbar = () => {
  return (
    <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

      <div>

        <h1 className="text-3xl font-bold text-white">
          Products
        </h1>

        <p className="mt-2 text-slate-400">
          Manage all vehicles.
        </p>

      </div>

      <div className="flex flex-col gap-4 md:flex-row">

        {/* Search */}

        <div className="flex h-12 items-center rounded-xl border border-[#1D3557] bg-[#0B1624] px-4">

          <Search
            size={18}
            className="text-slate-500"
          />

          <input
            type="text"
            placeholder="Search vehicle..."
            className="ml-3 w-64 bg-transparent text-white outline-none placeholder:text-slate-500"
          />

        </div>

        {/* Category */}

        <select className="h-12 rounded-xl border border-[#1D3557] bg-[#0B1624] px-4 text-white outline-none">

          <option>All Categories</option>
          <option>SUV</option>
          <option>Sedan</option>
          <option>Coupe</option>
          <option>Electric</option>

        </select>

        {/* Brand */}

        <select className="h-12 rounded-xl border border-[#1D3557] bg-[#0B1624] px-4 text-white outline-none">

          <option>All Brands</option>
          <option>BMW</option>
          <option>Audi</option>
          <option>Mercedes</option>
          <option>Porsche</option>

        </select>

        <Link
          to="/admin/products/add"
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 font-semibold text-black transition hover:bg-cyan-400"
        >

          <Plus size={20} />

          Add Product

        </Link>

      </div>

    </div>
  );
};

export default ProductToolbar;