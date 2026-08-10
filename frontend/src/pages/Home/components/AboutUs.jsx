import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const AboutUs = () => {
  return (
    <section className="relative overflow-hidden bg-[#030712] py-32">

      {/* Background */}

      <div className="absolute inset-0">

        {/* Gradient */}

        <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#07111f] to-[#081426]" />

        {/* Cyan Glow */}

        <div className="absolute left-[-150px] top-40 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[170px]" />

        {/* Blue Glow */}

        <div className="absolute right-[-120px] bottom-20 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[150px]" />

      </div>


      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">


          {/* LEFT CONTENT */}

          <div>


            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs font-semibold uppercase tracking-[4px] text-cyan-300">

              About AUTORA

            </span>


            <h2 className="mt-8 text-5xl font-black leading-[1.05] text-[#F1F7FF] md:text-7xl">

              Beyond The

              <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">

                Machine.

              </span>

            </h2>


            <p className="mt-8 max-w-xl text-lg leading-9 text-[#8295AA]">

              AUTORA is built for drivers who believe
              vehicles are more than transportation.

              We bring together luxury, performance
              and innovation through a carefully curated
              automotive experience.

            </p>


            <p className="mt-5 max-w-xl text-lg leading-9 text-[#8295AA]">

              Every vehicle represents exceptional
              engineering, timeless design and the
              passion behind modern driving.

            </p>


            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00E5FF] px-8 py-4 font-semibold text-white transition duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,229,255,.35)]"
            >

              Discover AUTORA

              <FiArrowRight className="transition group-hover:translate-x-2" />

            </Link>


          </div>


          {/* RIGHT IMAGE */}


          <div className="relative">

            {/* Glow */}

            <div className="absolute -inset-10 rounded-[50px] bg-cyan-400/10 blur-[80px]" />


            {/* Image Container */}

            <div
              className="group relative overflow-hidden rounded-[40px]
              border border-[#16304A]
              bg-[#081426]
              shadow-[0_30px_100px_rgba(0,0,0,.45)]"
            >

              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=90"
                alt="Luxury Automotive"
                className="
                h-[650px]
                w-full
                object-cover
                transition duration-700
                group-hover:scale-110
                "
              />


              {/* Dark Overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />


              {/* Cyan Border Glow */}

              <div className="
              absolute inset-0 
              rounded-[40px]
              ring-1 ring-cyan-400/20
              opacity-0
              transition duration-500
              group-hover:opacity-100
              " />


              {/* Floating Badge */}

              <div
                className="
                absolute bottom-8 left-8
                rounded-3xl
                border border-white/10
                bg-white/5
                px-7 py-6
                backdrop-blur-xl
                "
              >

                <p className="text-xs uppercase tracking-[4px] text-cyan-300">
                  Premium Experience
                </p>


                <h3 className="mt-3 text-3xl font-black text-white">
                  A New Era
                </h3>


                <p className="mt-2 text-[#8295AA]">
                  Of Automotive Excellence
                </p>


              </div>


            </div>


            {/* Floating Stats */}

            <div
              className="
              absolute -bottom-8 -right-8
              rounded-3xl
              border border-[#16304A]
              bg-[#081426]/90
              px-8 py-6
              backdrop-blur-xl
              "
            >

              <div className="grid grid-cols-3 gap-8">


                <div>

                  <h4 className="text-3xl font-black text-white">
                    10+
                  </h4>

                  <p className="mt-1 text-xs uppercase tracking-widest text-[#8295AA]">
                    Years
                  </p>

                </div>


                <div>

                  <h4 className="text-3xl font-black text-white">
                    50+
                  </h4>

                  <p className="mt-1 text-xs uppercase tracking-widest text-[#8295AA]">
                    Brands
                  </p>

                </div>


                <div>

                  <h4 className="text-3xl font-black text-white">
                    500+
                  </h4>

                  <p className="mt-1 text-xs uppercase tracking-widest text-[#8295AA]">
                    Cars
                  </p>

                </div>


              </div>

            </div>


          </div>


        </div>

      </div>


    </section>
  );
};


export default AboutUs;