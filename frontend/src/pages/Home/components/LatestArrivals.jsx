import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { getProducts } from "../../../services/productServices";

const LatestArrivals = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const loadCars = async () => {
      try {
        const data = await getProducts();
        const products = data.products || data;

        setCars(
          products
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 6)
        );
      } catch (err) {
        console.log(err);
      }
    };

    loadCars();
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#030712] py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-[#081426] to-[#030712]" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

          <div>
            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs tracking-[4px] text-cyan-300">
              NEW COLLECTION
            </span>

            <h2 className="mt-6 text-5xl font-black text-white">
              Latest
              <span className="text-cyan-400"> Arrivals</span>
            </h2>

            <p className="mt-5 max-w-xl text-[#8295AA]">
              Discover the newest additions to AUTORA's premium vehicle collection.
            </p>
          </div>

          <Link
            to="/shop"
            className="flex items-center gap-3 text-cyan-300 hover:text-white"
          >
            View All Cars
            <FiArrowRight />
          </Link>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {cars.map((car) => (

            <Link
              key={car._id}
              to={`/shop/${car._id}`}
              className="
                group overflow-hidden rounded-[30px]
                border border-[#16304A]
                bg-[#081426]
                transition duration-500
                hover:-translate-y-3
                hover:border-cyan-400/50
                hover:shadow-[0_20px_60px_rgba(0,229,255,.15)]
              "
            >

              <div className="relative h-72 overflow-hidden">

                <img
                  src={
                    car.image ||
                    car.images?.[0] ||
                    "https://placehold.co/900x600/081426/F1F7FF?text=AUTORA"
                  }
                  alt={car.name}
                  className="
                    h-full w-full object-cover
                    transition duration-700
                    group-hover:scale-110
                  "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] to-transparent" />

                <span
                  className="
                    absolute left-5 top-5
                    rounded-full bg-cyan-400/20
                    border border-cyan-400/30
                    px-4 py-2 text-xs
                    text-cyan-300
                  "
                >
                  NEW ARRIVAL
                </span>

              </div>

              <div className="p-6">

                <p className="text-sm text-cyan-300">
                  {car.brand}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-white">
                  {car.name}
                </h3>

                <div className="mt-5 flex items-center justify-between">

                  <span className="text-2xl font-black text-white">
                    ${car.price?.toLocaleString()}
                  </span>

                  <FiArrowRight className="text-cyan-400 transition group-hover:translate-x-2" />

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </section>
  );
};

export default LatestArrivals;