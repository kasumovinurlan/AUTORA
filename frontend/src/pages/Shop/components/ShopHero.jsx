import { FiSearch, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const ShopHero = () => {
  return (
    <section className="relative overflow-hidden bg-[#030712] pt-40 pb-24">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[170px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:70px_70px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-4xl text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[5px] text-cyan-300">
            PREMIUM INVENTORY
          </span>

          <h1 className="mt-8 text-6xl font-black leading-none text-white md:text-8xl">

            Find Your

            <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">
              Dream Car
            </span>

          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[#8295AA]">

            Browse verified luxury, sports, electric and performance
            vehicles from the world's leading manufacturers.

          </p>

        </div>

        {/* Quick Categories */}

        <div className="mt-14 flex flex-wrap justify-center gap-4">
                      {[
            "Luxury",
            "Sports",
            "SUV",
            "Electric",
            "Sedan",
            "Coupe",
          ].map((item) => (

            <button
              key={item}
              className="rounded-full border border-[#16304A] bg-[#081426]/70 px-6 py-3 text-sm font-medium text-[#d7e6f5] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              {item}
            </button>

          ))}

        </div>


        {/* Stats */}

        <div className="mt-20 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-[28px] border border-[#16304A] bg-[#081426]/70 p-8 text-center backdrop-blur-xl transition hover:border-cyan-400/40">

            <h3 className="text-5xl font-black text-white">
              500+
            </h3>

            <p className="mt-3 text-sm uppercase tracking-[4px] text-[#8295AA]">
              Premium Cars
            </p>

          </div>


          <div className="rounded-[28px] border border-[#16304A] bg-[#081426]/70 p-8 text-center backdrop-blur-xl transition hover:border-cyan-400/40">

            <h3 className="text-5xl font-black text-white">
              30+
            </h3>

            <p className="mt-3 text-sm uppercase tracking-[4px] text-[#8295AA]">
              Top Brands
            </p>

          </div>


          <div className="rounded-[28px] border border-[#16304A] bg-[#081426]/70 p-8 text-center backdrop-blur-xl transition hover:border-cyan-400/40">

            <h3 className="text-5xl font-black text-white">
              100%
            </h3>

            <p className="mt-3 text-sm uppercase tracking-[4px] text-[#8295AA]">
              Verified Listings
            </p>

          </div>


          <div className="rounded-[28px] border border-[#16304A] bg-[#081426]/70 p-8 text-center backdrop-blur-xl transition hover:border-cyan-400/40">

            <h3 className="text-5xl font-black text-white">
              24/7
            </h3>

            <p className="mt-3 text-sm uppercase tracking-[4px] text-[#8295AA]">
              Expert Support
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ShopHero;