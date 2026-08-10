import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const CTA = () => {
  return (
    <section className="relative overflow-hidden py-32 bg-[#030712]">

      {/* Background */}

      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Car"
          className="h-full w-full object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-[#030712]/80" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/60 to-[#030712]" />

        <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[160px]" />

        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 text-center">

        <span className="inline-block rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[4px] text-cyan-300">
          START YOUR JOURNEY
        </span>

        <h2 className="mt-8 text-5xl font-black leading-tight text-white md:text-7xl">
          Ready To Drive
          <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">
            Something Extraordinary?
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#8295AA]">
          Explore an exclusive collection of luxury, performance and premium
          vehicles carefully selected to deliver an exceptional driving
          experience.
        </p>

        <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

          <Link
            to="/shop"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00E5FF] px-8 py-4 font-semibold text-white transition duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,229,255,.35)]"
          >
            Explore Cars
            <FiArrowRight className="transition group-hover:translate-x-2" />
          </Link>

          <Link
            to="/collections"
            className="rounded-full border border-[#16304A] bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-cyan-400 hover:bg-cyan-400/10"
          >
            View Collections
          </Link>

        </div>

      </div>

    </section>
  );
};

export default CTA;