import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#030712]">

      {/* Background */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2400&q=90')",
        }}
      />

      {/* Cinematic Overlay */}

      <div className="absolute inset-0 bg-black/30" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/80 via-[#030712]/20 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-[#030712]/10" />


      {/* Subtle Cyan Light */}

      <div className="absolute right-[-10%] top-[35%] h-[450px] w-[450px] rounded-full bg-cyan-400/10 blur-[160px]" />


      {/* Content */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] flex-col justify-between px-6 py-10 lg:px-12">


        {/* Top */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <span className="h-[1px] w-10 bg-cyan-400" />

            <span className="text-[10px] uppercase tracking-[5px] text-white/70">
              AUTORA
            </span>

          </div>


          <div className="hidden items-center gap-8 md:flex">

            <span className="text-[10px] uppercase tracking-[4px] text-white/50">
              EST. 2026
            </span>

            <span className="h-8 w-px bg-white/20" />

            <span className="text-[10px] uppercase tracking-[4px] text-cyan-300">
              A Higher Standard
            </span>

          </div>

        </div>


        {/* Main */}

        <div className="pb-8 pt-32 lg:pb-14">

          <div className="max-w-5xl">

            <p className="mb-6 text-xs uppercase tracking-[6px] text-cyan-300">
              THE AUTOMOTIVE EXPERIENCE
            </p>


            <h1 className="text-6xl font-black leading-[0.9] tracking-[-4px] text-white sm:text-7xl md:text-8xl lg:text-[120px]">

              Built

              <span className="mx-3 font-light text-white/40">
                for
              </span>

              <span className="text-white">
                the
              </span>

              <span className="block bg-gradient-to-r from-white via-white to-cyan-300 bg-clip-text text-transparent">
                Extraordinary.
              </span>

            </h1>


            <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">

              <p className="max-w-lg text-sm leading-7 text-white/60 md:text-base">
                Discover a carefully selected collection of exceptional
                vehicles where performance, design and presence come
                together.
              </p>


              <Link
                to="/shop"
                className="group flex w-fit items-center gap-5 border-b border-white/30 pb-4 text-sm font-medium uppercase tracking-[3px] text-white transition-all duration-300 hover:border-cyan-400 hover:text-cyan-300"
              >

                Explore Vehicles

                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-cyan-400 group-hover:bg-cyan-400 group-hover:text-[#030712]">

                  <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />

                </span>

              </Link>

            </div>

          </div>

        </div>


        {/* Bottom */}

        <div className="flex items-end justify-between border-t border-white/10 pt-5">

          <div className="flex items-center gap-6">

            <span className="text-[10px] uppercase tracking-[4px] text-white/40">
              Premium Collection
            </span>

            <span className="h-px w-16 bg-white/20" />

            <span className="text-[10px] uppercase tracking-[4px] text-white/40">
              2026
            </span>

          </div>


          <div className="hidden items-center gap-3 md:flex">

            <span className="text-[9px] uppercase tracking-[4px] text-white/40">
              Scroll
            </span>

            <div className="h-10 w-[1px] bg-gradient-to-b from-cyan-400 to-transparent" />

          </div>

        </div>

      </div>


      {/* Edge Detail */}

      <div className="absolute bottom-1/2 right-5 hidden rotate-90 lg:block">

        <span className="text-[9px] uppercase tracking-[7px] text-white/20">
          DRIVE • DESIGN • PERFORMANCE
        </span>

      </div>

    </section>
  );
};

export default Hero;