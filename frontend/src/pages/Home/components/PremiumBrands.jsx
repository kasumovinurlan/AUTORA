import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { TbBrandMercedes } from "react-icons/tb";
import { FaCarSide } from "react-icons/fa6";

import {
  SiBmw,
  SiAudi,
  SiFerrari,
  SiPorsche,
  SiBentley,
  SiLamborghini,
  SiRollsroyce,
  SiKia,
  SiHyundai,
  SiVolkswagen,
} from "react-icons/si";
import { getProducts } from "../../../services/productServices";

const brandConfig = {
  BMW: {
    icon: SiBmw,
  },
  Audi: {
    icon: SiAudi,
  },
  Ferrari: {
    icon: SiFerrari,
  },
  Porsche: {
    icon: SiPorsche,
  },
  Bentley: {
    icon: SiBentley,
  },
  Lamborghini: {
    icon: SiLamborghini,
  },
  "Mercedes-Benz": {
    icon: TbBrandMercedes,
  },
  "Rolls-Royce": {
    icon: SiRollsroyce
  },
  "Land-Rover": {
    icon: FaCarSide
  },
  "Volkswagen": {
    icon: SiVolkswagen
  },
  "Hyundai": {
    icon: SiHyundai
  },
  "Kia": {
    icon: SiKia
  }
};

const PremiumBrands = () => {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const data = await getProducts();

        const cars = data.products || data;

        const grouped = {};

        cars.forEach((car) => {
          if (!car.brand) return;

          if (!grouped[car.brand]) {
            grouped[car.brand] = {
              name: car.brand,
              total: 1,
            };
          } else {
            grouped[car.brand].total++;
          }
        });

        setBrands(Object.values(grouped));
      } catch (err) {
        console.log(err);
      }
    };

    loadBrands();
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#030712] py-24">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-[180px]" />

        <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[200px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-14 text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[4px] text-cyan-300">

            Premium Brands

          </span>

          <h2 className="mt-6 text-5xl font-black text-white">

            Explore

            <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">

              Luxury Manufacturers

            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-[#8295AA]">

            Browse premium vehicles from the world's most iconic automotive manufacturers.

          </p>

        </div>

        {/* Brand Cards */}

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
                    {brands.slice(0, 6).map((brand) => {
            const Icon = brandConfig[brand.name]?.icon || FaCarSide;

            return (
              <Link
                key={brand.name}
                to={`/shop?brand=${encodeURIComponent(brand.name)}`}
                className="
                  group
                  flex
                  h-[170px]
                  flex-col
                  items-center
                  justify-center
                  rounded-[28px]
                  border
                  border-[#16304A]
                  bg-[#081426]/80
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-cyan-400/40
                  hover:shadow-[0_20px_50px_rgba(0,229,255,.18)]
                "
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#16304A] bg-[#030712] transition-all duration-300 group-hover:border-cyan-400/40">

                  <Icon
                    size={40}
                    className="text-white transition-all duration-300 group-hover:scale-110 group-hover:text-cyan-300"
                  />

                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {brand.name}
                </h3>

                <p className="mt-1 text-sm text-[#8295AA]">
                  {brand.total} Vehicles
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">

          <Link
            to="/brands"
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-gradient-to-r
              from-[#2563EB]
              to-[#00E5FF]
              px-8
              py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-[0_0_35px_rgba(0,229,255,.35)]
            "
          >
            Explore All Brands

            <FiArrowRight
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default PremiumBrands;