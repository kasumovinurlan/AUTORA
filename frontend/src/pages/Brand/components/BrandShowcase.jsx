import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { FaCarSide } from "react-icons/fa6";
import {
  SiAudi,
  SiBentley,
  SiBmw,
  SiFerrari,
  SiPorsche,
  SiToyota,
  SiVolkswagen,
  SiKia,
  SiHyundai,
  SiRollsroyce
} from "react-icons/si";

import { getProducts } from "../../../services/productServices";

const brandIcons = {
  BMW: SiBmw,
  Audi: SiAudi,
  Porsche: SiPorsche,
  Ferrari: SiFerrari,
  Bentley: SiBentley,
  Toyota: SiToyota,
  Volkswagen: SiVolkswagen,
  Kia: SiKia,
  Hyundai: SiHyundai,
  RollsRoyce: SiRollsroyce,
};

const BrandsShowcase = () => {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    loadBrands();
  }, []);

  const loadBrands = async () => {
    try {
      const data = await getProducts();

      const products = data.products || data;

      if (!Array.isArray(products)) return;

      const grouped = {};

      products.forEach((car) => {
        if (!car.brand) return;

        if (!grouped[car.brand]) {
          grouped[car.brand] = {
            brand: car.brand,
            total: 1,
            image:
              car.images?.[0] ||
              "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
          };
        } else {
          grouped[car.brand].total++;
        }
      });

      setBrands(
        Object.values(grouped).sort((a, b) => b.total - a.total)
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#030712] py-28">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#00E5FF08,transparent_60%)]" />

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-20 text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[5px] text-cyan-300">
            PREMIUM BRANDS
          </span>

          <h2 className="mt-6 text-5xl font-black text-white md:text-6xl">
            Explore By
            <span className="bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">
              {" "}Manufacturer
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#8295AA]">
            Discover the world's most prestigious automotive manufacturers,
            each offering a unique driving experience.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                      {brands.map((item) => {
            const Icon = brandIcons[item.brand] || FaCarSide;

            return (
              <Link
                key={item.brand}
                to={`/shop?brand=${encodeURIComponent(item.brand)}`}
                className="group relative overflow-hidden rounded-[30px] border border-[#16304A] bg-[#081426]/90 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_25px_60px_rgba(0,229,255,.18)]"
              >
                {/* Background */}

                <img
                  src={item.image}
                  alt={item.brand}
                  className="absolute inset-0 h-full w-full object-cover opacity-15 transition duration-700 group-hover:scale-110 group-hover:opacity-25"
                />

                <div className="absolute inset-0 bg-gradient-to-br from-[#030712]/95 via-[#081426]/92 to-[#081426]" />

                <div className="relative z-10 flex h-full flex-col p-8">

                  {/* Top */}

                  <div className="flex items-center justify-between">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 transition duration-300 group-hover:scale-110 group-hover:border-cyan-400">

                      <Icon className="text-3xl text-cyan-300" />

                    </div>

                    <span className="rounded-full border border-[#16304A] bg-white/5 px-4 py-2 text-xs uppercase tracking-[3px] text-[#b8c7d8]">
                      {item.total} Vehicles
                    </span>

                  </div>

                  {/* Brand */}

                  <div className="mt-10">

                    <h3 className="text-4xl font-black text-white">
                      {item.brand}
                    </h3>

                    <div className="mt-4 h-[2px] w-20 bg-gradient-to-r from-cyan-400 to-transparent transition-all duration-500 group-hover:w-36" />

                    <p className="mt-6 leading-8 text-[#8295AA]">
                      Discover premium {item.brand} vehicles with outstanding
                      performance, cutting-edge technology and timeless design.
                    </p>

                  </div>

                  {/* Bottom */}

                  <div className="mt-auto pt-10">

                    <div className="flex items-center justify-between">

                      <div>

                        <p className="text-xs uppercase tracking-[3px] text-[#8295AA]">
                          Available Inventory
                        </p>

                        <h4 className="mt-2 text-3xl font-black text-white">
                          {item.total}
                        </h4>

                      </div>

                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 transition-all duration-300 group-hover:scale-110 group-hover:border-cyan-400 group-hover:bg-cyan-400/20">

                        <FiArrowRight className="text-xl text-cyan-300 transition-transform duration-300 group-hover:translate-x-1" />

                      </div>

                    </div>

                  </div>

                </div>

              </Link>
            );
          })}
        </div>

      </div>

    </section>
  );
};

export default BrandsShowcase;