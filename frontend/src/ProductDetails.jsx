import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowRight,
  FiCalendar,
  FiDroplet,
  FiCpu,
} from "react-icons/fi";
import {
  MdSpeed,
  MdOutlineColorLens,
} from "react-icons/md";

import {
  getProductById,
  getProducts,
} from "./services/productServices";

const ProductDetails = () => {

  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [relatedCars, setRelatedCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {

      setLoading(true);

      const data = await getProductById(id);

      const currentCar = data.product || data;

      setCar(currentCar);

      const all = await getProducts();

      const products = all.products || all;

      setRelatedCars(
        products
          .filter(
            (item) =>
              item.category === currentCar.category &&
              item._id !== currentCar._id
          )
          .slice(0, 4)
      );

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#030712]">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent"></div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#030712] text-white text-3xl font-bold">
        Vehicle Not Found
      </div>
    );
  }

  const image =
    car.image ||
    car.images?.[0] ||
    "https://placehold.co/900x700/081426/ffffff?text=AUTORA";

  return (

    <section className="bg-[#030712] py-24">

      <div className="mx-auto max-w-7xl px-6">

        {/* Top */}

        <div className="grid gap-10 lg:grid-cols-[470px_1fr]">

          {/* IMAGE */}

          <div className="overflow-hidden rounded-[32px] border border-[#16304A] bg-[#081426]">

            <img
              src={image}
              alt={car.name}
              className="h-[450px] w-full object-cover"
            />

          </div>

          {/* RIGHT */}

          <div className="grid grid-cols-2 gap-5">

            <div className="rounded-2xl border border-[#16304A] bg-[#081426] p-5">

              <div className="mb-3 flex items-center gap-3 text-cyan-300">
                <FiCalendar size={22}/>
                <span className="text-sm text-[#8295AA]">
                  Year
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">
                {car.year}
              </h3>

            </div>

            <div className="rounded-2xl border border-[#16304A] bg-[#081426] p-5">

              <div className="mb-3 flex items-center gap-3 text-cyan-300">

                <MdSpeed size={22}/>

                <span className="text-sm text-[#8295AA]">

                  Mileage

                </span>

              </div>

              <h3 className="text-xl font-bold text-white">

                {car.mileage?.toLocaleString()} km

              </h3>

            </div>
                        <div className="rounded-2xl border border-[#16304A] bg-[#081426] p-5">

              <div className="mb-3 flex items-center gap-3 text-cyan-300">

                <FiDroplet size={22} />

                <span className="text-sm text-[#8295AA]">
                  Fuel
                </span>

              </div>

              <h3 className="text-xl font-bold text-white">
                {car.fuel}
              </h3>

            </div>

            <div className="rounded-2xl border border-[#16304A] bg-[#081426] p-5">

              <div className="mb-3 flex items-center gap-3 text-cyan-300">

                <FiCpu size={22} />

                <span className="text-sm text-[#8295AA]">
                  Engine
                </span>

              </div>

              <h3 className="text-xl font-bold text-white">
                {car.engine}
              </h3>

            </div>

            <div className="rounded-2xl border border-[#16304A] bg-[#081426] p-5">

              <div className="mb-3 flex items-center gap-3 text-cyan-300">

                <MdSpeed size={22} />

                <span className="text-sm text-[#8295AA]">
                  Horsepower
                </span>

              </div>

              <h3 className="text-xl font-bold text-white">
                {car.horsepower} HP
              </h3>

            </div>

            <div className="rounded-2xl border border-[#16304A] bg-[#081426] p-5">

              <div className="mb-3 flex items-center gap-3 text-cyan-300">

                <MdOutlineColorLens size={22} />

                <span className="text-sm text-[#8295AA]">
                  Color
                </span>

              </div>

              <h3 className="text-xl font-bold text-white">
                {car.color}
              </h3>

            </div>

            <div className="col-span-2 rounded-2xl border border-[#16304A] bg-[#081426] p-5">

              <div className="flex items-center justify-between">

                <span className="text-[#8295AA]">
                  Stock
                </span>

                <span className="text-2xl font-black text-white">
                  {car.stock}
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Brand + Price */}

        <div className="mt-10 flex items-center justify-between border-b border-[#16304A] pb-6">

          <span className="text-lg font-semibold uppercase tracking-[4px] text-cyan-300">
            {car.brand}
          </span>

          <div className="flex items-center gap-4">

            {car.oldPrice && (

              <span className="text-2xl text-[#6B7A90] line-through">
                ${car.oldPrice.toLocaleString()}
              </span>

            )}

            <span className="text-5xl font-black text-white">
              ${car.price?.toLocaleString()}
            </span>

          </div>

        </div>

        {/* Name */}

        <h1 className="mt-7 text-5xl font-black text-white">
          {car.name}
        </h1>

        {car.featured && (

          <span className="mt-6 inline-flex rounded-full bg-cyan-400/15 px-5 py-2 text-sm font-semibold uppercase tracking-[2px] text-cyan-300">

            Featured Vehicle

          </span>

        )}

        {/* Description */}

        <div className="mt-12 rounded-[30px] border border-[#16304A] bg-[#081426] p-8">

          <h2 className="text-3xl font-black text-white">
            Description
          </h2>

          <p className="mt-6 leading-8 text-[#8295AA]">
            {car.description}
          </p>

        </div>

        {/* Related Cars */}
                {relatedCars.length > 0 && (

          <div className="mt-24">

            <div className="mb-10 flex items-center justify-between">

              <div>

                <span className="text-sm uppercase tracking-[4px] text-cyan-300">
                  MORE VEHICLES
                </span>

                <h2 className="mt-3 text-4xl font-black text-white">
                  Related Cars
                </h2>

              </div>

              <Link
                to="/shop"
                className="flex items-center gap-3 text-cyan-300 transition hover:text-white"
              >
                View All

                <FiArrowRight />

              </Link>

            </div>

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

              {relatedCars.map((item) => {

                const img =
                  item.image ||
                  item.images?.[0] ||
                  "https://placehold.co/700x450/081426/ffffff?text=AUTORA";

                return (

                  <Link
                    key={item._id}
                    to={`/shop/${item._id}`}
                    className="
                      group
                      overflow-hidden
                      rounded-[26px]
                      border
                      border-[#16304A]
                      bg-[#081426]
                      transition-all
                      duration-300
                      hover:-translate-y-2
                      hover:border-cyan-400/40
                      hover:shadow-[0_15px_40px_rgba(0,229,255,.18)]
                    "
                  >

                    <div className="overflow-hidden">

                      <img
                        src={img}
                        alt={item.name}
                        className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                      />

                    </div>

                    <div className="p-6">

                      <p className="text-sm uppercase tracking-[3px] text-cyan-300">
                        {item.brand}
                      </p>

                      <h3 className="mt-2 line-clamp-2 text-2xl font-bold text-white">
                        {item.name}
                      </h3>

                      <div className="mt-6 flex items-center justify-between">

                        <span className="text-2xl font-black text-white">
                          ${item.price?.toLocaleString()}
                        </span>

                        <FiArrowRight className="text-cyan-300 transition duration-300 group-hover:translate-x-2" />

                      </div>

                    </div>

                  </Link>

                );

              })}

            </div>

          </div>

        )}

      </div>

    </section>

  );

};

export default ProductDetails;