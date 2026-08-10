import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { FaCarSide } from "react-icons/fa6";
import { TbBrandMercedes } from "react-icons/tb";
import {
  SiAudi,
  SiBentley,
  SiBmw,
  SiFerrari,
  SiPorsche,
  SiTesla,
  SiToyota,
} from "react-icons/si";

const BrandsHero = () => {
  const brands = [
  { name: "BMW", icon: SiBmw },
  { name: "Audi", icon: SiAudi },
  { name: "Porsche", icon: SiPorsche },
{ name: "Mercedes", icon: TbBrandMercedes},
  { name: "Tesla", icon: SiTesla },
  { name: "Ferrari", icon: SiFerrari },
  { name: "Bentley", icon: SiBentley },
  { name: "Toyota", icon: SiToyota },
];
  return (
    <section className="relative overflow-hidden bg-[#030712]">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#00E5FF10,transparent_55%)]"/>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:70px_70px]"/>

        <div className="absolute left-1/2 top-40 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[170px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-36 pb-24">

        {/* Heading */}

        <div className="mx-auto max-w-4xl text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[5px] text-cyan-300">
            WORLD CLASS MANUFACTURERS
          </span>

          <h1 className="mt-8 text-6xl font-black leading-none text-white md:text-8xl">

            Discover

            <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">

              Automotive Excellence

            </span>

          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[#8295AA]">

            Browse premium manufacturers from around the world.
            Explore luxury, performance and innovation from the
            industry's most iconic automotive brands.

          </p>

        </div>

        {/* Floating Brand Pills */}

        {/* Floating Brand Pills */}

<div className="mt-16 flex flex-wrap justify-center gap-4">

  {brands.map((brand) => {

    const Icon = brand.icon || FaCarSide;

    return (

      <Link
        key={brand.name}
        to={`/shop?brand=${encodeURIComponent(brand.name)}`}
        className="group flex items-center gap-3 rounded-full border border-[#16304A] bg-[#081426]/80 px-6 py-3 text-sm font-medium text-[#d7e6f5] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-300 hover:shadow-[0_10px_35px_rgba(0,229,255,.18)]"
      >

        <Icon className="text-xl text-cyan-300 transition duration-300 group-hover:scale-125 group-hover:rotate-6" />

        <span>{brand.name}</span>

      </Link>

    );

  })}

</div>

        {/* CTA */}

        <div className="mt-16 flex justify-center">

          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00E5FF] px-10 py-5 font-semibold text-white transition duration-300 hover:scale-105 hover:shadow-[0_0_45px_rgba(0,229,255,.35)]"
          >
            Explore All Vehicles

            <FiArrowRight className="transition group-hover:translate-x-2" />

          </Link>

        </div>

      </div>

    </section>
  );
};

export default BrandsHero;