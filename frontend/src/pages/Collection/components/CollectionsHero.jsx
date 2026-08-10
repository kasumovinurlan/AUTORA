import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const CollectionsHero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#030712] flex items-center">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80"
          alt="Collections"
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/80 to-transparent" />
        <div className="absolute left-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[180px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left */}

        <div>

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[4px] text-cyan-300">
            AUTORA COLLECTIONS
          </span>

          <h1 className="mt-8 text-6xl font-black leading-none text-white lg:text-8xl">
            Curated
            <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">
              For Every Drive
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-[#8295AA]">
            Discover carefully curated collections designed around performance,
            luxury, innovation and every lifestyle behind the wheel.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              to="/shop"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00E5FF] px-8 py-4 font-semibold text-white transition hover:scale-105"
            >
              Explore Collection
              <FiArrowRight className="transition group-hover:translate-x-2" />
            </Link>

            <Link
              to="/brands"
              className="rounded-full border border-[#16304A] bg-white/5 px-8 py-4 text-white backdrop-blur-xl transition hover:border-cyan-400 hover:bg-cyan-400/10"
            >
              Browse Brands
            </Link>

          </div>

        </div>

        {/* Right */}

        <div className="relative hidden lg:block">

          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80"
            alt="Luxury Car"
            className="rounded-[40px] border border-[#16304A] shadow-2xl transition duration-700 hover:scale-105"
          />

          <div className="absolute -bottom-8 -left-8 rounded-3xl border border-[#16304A] bg-[#081426]/90 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[4px] text-cyan-300">
              Exclusive Collections
            </p>
            <h3 className="mt-2 text-3xl font-black text-white">
              Premium Selection
            </h3>
          </div>

        </div>

      </div>

    </section>
  );
};

export default CollectionsHero;