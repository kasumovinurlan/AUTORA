import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { getProducts } from "../../../services/productServices";

const BrowseCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);

      const data = await getProducts();

      const products = data.products || data;

      if (!Array.isArray(products)) {
        setCategories([]);
        return;
      }

      const grouped = {};

      products.forEach((car) => {
        if (!car.category) return;

        if (!grouped[car.category]) {
          grouped[car.category] = {
            name: car.category,
            image: car.images?.[0] || car.image || "",
            total: 1,
          };
        } else {
          grouped[car.category].total++;
        }
      });

      setCategories(Object.values(grouped));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#030712] py-28">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#07111f] to-[#081426]" />

        <div className="absolute -left-52 top-20 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[180px]" />

        <div className="absolute -right-44 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[180px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-16 text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[4px] text-cyan-300">

            Browse Categories

          </span>

          <h2 className="mt-6 text-5xl font-black text-white">

            Find Your

            <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">

              Driving Style

            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#8295AA]">

            Browse vehicles by category and
            discover the perfect match
            for your lifestyle.

          </p>

        </div>

        {/* Grid */}
<div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

  {loading &&
    [...Array(6)].map((_, index) => (
      <div
        key={index}
        className="h-[340px] animate-pulse rounded-[30px] border border-[#16304A] bg-[#081426]"
      />
    ))}

  {!loading &&
    categories.map((category) => (
      <Link
        key={category.name}
        to={`/shop?category=${encodeURIComponent(category.name)}`}
        className="group relative h-[340px] overflow-hidden rounded-[30px] border border-[#16304A] bg-[#081426] transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(0,229,255,.18)]"
      >
        {/* Background Image */}

        <img
          src={
            category.image ||
            "https://placehold.co/900x700/081426/F1F7FF?text=AUTORA"
          }
          alt={category.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent" />

        {/* Hover Glow */}

        <div className="absolute inset-0 bg-cyan-400/0 transition-all duration-500 group-hover:bg-cyan-400/5" />

        {/* Content */}

        <div className="absolute bottom-0 left-0 w-full p-8">

          <span className="text-sm uppercase tracking-[4px] text-cyan-300">
            {category.total} Vehicles
          </span>

          <h3 className="mt-2 text-3xl font-black text-white">
            {category.name}
          </h3>

          <div className="mt-6 flex items-center gap-3 text-cyan-300 transition-all duration-300 group-hover:gap-5">
            <span className="font-medium">
              Explore Category
            </span>

            <FiArrowRight className="text-lg" />
          </div>

        </div>

      </Link>
    ))}

  {!loading && categories.length === 0 && (
    <div className="col-span-full rounded-[30px] border border-[#16304A] bg-[#081426]/60 py-24 text-center backdrop-blur-xl">

      <h3 className="text-3xl font-bold text-white">
        No Categories Found
      </h3>

      <p className="mt-4 text-[#8295AA]">
        Categories will appear here when vehicles are added.
      </p>

    </div>
  )}

</div>

</div>

</section>
);
};

export default BrowseCategories;