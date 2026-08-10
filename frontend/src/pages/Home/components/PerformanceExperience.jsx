import { Link } from "react-router-dom";
import { FiArrowRight, FiZap } from "react-icons/fi";

const PerformanceExperience = () => {

  return (
    <section className="relative overflow-hidden bg-[#030712] py-32">

      <div className="absolute inset-0">

        <img
          src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1800&q=90"
          alt="Performance Car"
          className="h-full w-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/80 to-[#030712]/40"/>

      </div>


      <div className="relative mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-12 lg:grid-cols-2">


          {/* Content */}

          <div>

            <span className="
            flex w-fit items-center gap-2
            rounded-full border border-cyan-400/20
            bg-cyan-400/10 px-5 py-2
            text-xs tracking-[4px]
            text-cyan-300">

              <FiZap/>
              PERFORMANCE

            </span>


            <h2 className="
            mt-8 text-5xl font-black
            leading-tight text-white md:text-7xl">

              Built For

              <span className="block text-cyan-400">
                Pure Emotion
              </span>

            </h2>


            <p className="
            mt-6 max-w-xl text-lg
            leading-8 text-[#8295AA]">

              Experience vehicles engineered with
              precision, power and innovation.
              Every drive becomes an unforgettable journey.

            </p>


            <Link
              to="/shop"
              className="
              group mt-10 inline-flex
              items-center gap-3
              rounded-full
              bg-gradient-to-r
              from-[#2563EB]
              to-[#00E5FF]
              px-8 py-4
              font-semibold text-white
              transition hover:scale-105"
            >

              Explore Performance Cars

              <FiArrowRight className="transition group-hover:translate-x-2"/>

            </Link>

          </div>



          {/* Stats */}

          <div className="
          grid gap-5
          sm:grid-cols-2">


            {[
              ["700+", "Horsepower"],
              ["3.0s", "0-100 KM/H"],
              ["350+", "Top Speed"],
              ["100%", "Driving Emotion"],
            ].map((item)=>(

              <div
                key={item[1]}
                className="
                rounded-3xl
                border border-[#16304A]
                bg-white/5
                p-8 backdrop-blur-xl
                transition
                hover:border-cyan-400/50"
              >

                <h3 className="
                text-4xl font-black text-white">

                  {item[0]}

                </h3>

                <p className="
                mt-3 text-sm uppercase
                tracking-widest text-[#8295AA]">

                  {item[1]}

                </p>

              </div>

            ))}


          </div>


        </div>

      </div>


    </section>
  );
};


export default PerformanceExperience;