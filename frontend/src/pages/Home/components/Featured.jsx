import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import { getProducts } from "../../../services/productServices";
import FeaturedCarCard from "./FeaturedCarCard";

const Featured = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedCars();
  }, []);

  const loadFeaturedCars = async () => {
    try {
      setLoading(true);

      const data = await getProducts();

      // Backend:
      // { success:true, products:[...] }

      const products = data.products || data;

      const featured = Array.isArray(products)
        ? products.filter((item) => item.featured)
        : [];

      setCars(featured);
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

        <div className="absolute -left-52 top-20 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[170px]" />

        <div className="absolute -right-32 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[160px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Header */}

        <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

          <div>

            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[4px] text-cyan-300">

              Featured Collection

            </span>

            <h2 className="mt-6 text-5xl font-black text-white">

              Discover

              <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">

                Premium Vehicles

              </span>

            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#8295AA]">

              Explore a handpicked collection of luxury,
              sports and performance vehicles chosen
              for drivers who expect the extraordinary.

            </p>

          </div>

          <Link
            to="/shop"
            className="group flex items-center gap-3 text-cyan-300 transition hover:text-white"
          >

            View All Cars

            <FiArrowRight className="transition group-hover:translate-x-2" />

          </Link>

        </div>

        {/* Grid */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {loading &&
            [...Array(6)].map((_, index) => (
              <div
                key={index}
                className="h-[430px] animate-pulse rounded-[30px] border border-[#16304A] bg-[#081426]"
              />
            ))}

          {!loading &&
            cars.map((car) => (
              <FeaturedCarCard
                key={car._id}
                car={car}
              />
            ))}

          {!loading && cars.length === 0 && (
            <div className="col-span-full rounded-[30px] border border-[#16304A] bg-[#081426]/60 py-24 text-center backdrop-blur-xl">

              <h3 className="text-3xl font-bold text-white">
                No Featured Cars
              </h3>

              <p className="mt-4 text-[#8295AA]">
                Featured vehicles will appear here.
              </p>

            </div>
          )}

        </div>
              </div>
    </section>
  );
};

export default Featured;