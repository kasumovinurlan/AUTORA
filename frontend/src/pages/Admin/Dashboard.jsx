import {
  Car,
  LayoutGrid,
  DollarSign,
  PackageSearch,
} from "lucide-react";

import StatCard from "./components/StatCard";

const Dashboard = () => {
  // Backend gələndə buranı API dolduracaq.
  const stats = {
    totalCars: 0,
    totalCategories: 0,
    totalBrands: 0,
    totalStock: 0,
  };

  return (
    <div className="space-y-8">

      {/* Heading */}

      <div>

        <h1 className="text-3xl font-bold text-white">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-400">
          Welcome to AUTORA Admin Panel.
        </p>

      </div>

      {/* Stats */}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Cars"
          value={stats.totalCars}
          icon={<Car size={28} />}
        />

        <StatCard
          title="Categories"
          value={stats.totalCategories}
          icon={<LayoutGrid size={28} />}
        />

        <StatCard
          title="Brands"
          value={stats.totalBrands}
          icon={<DollarSign size={28} />}
        />

        <StatCard
          title="Stock"
          value={stats.totalStock}
          icon={<PackageSearch size={28} />}
        />

      </div>

      {/* Recent Products */}

      <div className="rounded-2xl border border-[#1A2A40] bg-[#0B1624]">

        <div className="border-b border-[#1A2A40] px-6 py-5">

          <h2 className="text-xl font-semibold text-white">
            Recently Added Cars
          </h2>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="text-left text-sm text-slate-400">

                <th className="px-6 py-4">Image</th>

                <th className="px-6 py-4">Name</th>

                <th className="px-6 py-4">Brand</th>

                <th className="px-6 py-4">Category</th>

                <th className="px-6 py-4">Price</th>

                <th className="px-6 py-4">Stock</th>

              </tr>

            </thead>

            <tbody>

              <tr>

                <td
                  colSpan={6}
                  className="py-20 text-center text-slate-500"
                >
                  No cars found.
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;