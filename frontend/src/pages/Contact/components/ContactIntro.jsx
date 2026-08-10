import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCalendar,
  FiShield,
  FiGlobe,
} from "react-icons/fi";


const ContactIntro = () => {
  return (
    <section className="relative overflow-hidden bg-[#030712] py-32">


      {/* Background */}

      <div className="absolute inset-0">

        <img
          src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=2200&q=80"
          alt="Luxury showroom"
          className="h-full w-full object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/80 via-[#030712]/90 to-[#030712]" />

        <div className="absolute left-1/2 top-40 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[180px]" />

      </div>



      <div className="relative mx-auto max-w-7xl px-6">


        {/* Heading */}

        <div className="mx-auto max-w-4xl text-center">


          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[5px] text-cyan-300">
            PRIVATE AUTOMOTIVE EXPERIENCE
          </span>


          <h1 className="mt-8 text-6xl font-black leading-tight text-white md:text-8xl">

            Connect With

            <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">
              AUTORA
            </span>

          </h1>


          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[#8295AA]">

            Experience a premium automotive consultation designed
            around your preferences, lifestyle and driving ambitions.

          </p>


        </div>



        {/* Main Card */}

        <div className="mt-20 rounded-[40px] border border-[#16304A] bg-[#081426]/70 p-8 backdrop-blur-xl lg:p-12">


          <div className="grid items-center gap-12 lg:grid-cols-2">


            {/* Left Content */}

            <div>


              <p className="text-xs uppercase tracking-[5px] text-cyan-300">
                PREMIUM CONSULTATION
              </p>


              <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">

                More Than A Car,

                <span className="block text-cyan-400">
                  A Lifestyle Choice
                </span>

              </h2>


              <p className="mt-6 leading-8 text-[#8295AA]">

                Our specialists help you discover the perfect vehicle
                from the world's most respected automotive manufacturers.

              </p>



              <div className="mt-10 space-y-6">


                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10">

                    <FiCalendar className="text-2xl text-cyan-300"/>

                  </div>


                  <div>

                    <h3 className="font-semibold text-white">
                      Private Appointments
                    </h3>

                    <p className="text-sm text-[#8295AA]">
                      Schedule a personal consultation
                    </p>

                  </div>

                </div>



                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10">

                    <FiShield className="text-2xl text-cyan-300"/>

                  </div>


                  <div>

                    <h3 className="font-semibold text-white">
                      Trusted Selection
                    </h3>

                    <p className="text-sm text-[#8295AA]">
                      Verified premium vehicles
                    </p>

                  </div>

                </div>



                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10">

                    <FiGlobe className="text-2xl text-cyan-300"/>
                    
                  </div>


                  <div>

                    <h3 className="font-semibold text-white">
                      Global Brands
                    </h3>

                    <p className="text-sm text-[#8295AA]">
                      World's finest manufacturers
                    </p>

                  </div>

                </div>


              </div>


            </div>




            {/* Right Image */}


            <div className="relative">


              <div className="absolute -inset-5 rounded-[40px] bg-cyan-400/10 blur-3xl" />


              <div className="relative overflow-hidden rounded-[35px] border border-[#16304A]">


                <img
                  src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80"
                  alt="Luxury interior"
                  className="h-[520px] w-full object-cover transition duration-700 hover:scale-105"
                />


                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />


                <div className="absolute bottom-0 left-0 p-8">

                  <p className="text-xs uppercase tracking-[4px] text-cyan-300">
                    AUTORA EXPERIENCE
                  </p>

                  <h3 className="mt-3 text-3xl font-black text-white">
                    Luxury Beyond Driving
                  </h3>

                  <p className="mt-3 text-[#c0cedc]">
                    Personalized service for automotive enthusiasts.
                  </p>

                </div>


              </div>


            </div>


          </div>




          {/* CTA */}


          <div className="mt-12 flex justify-center">


            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00E5FF] px-10 py-5 font-semibold text-white transition hover:scale-105 hover:shadow-[0_0_45px_rgba(0,229,255,.35)]"
            >

              Book Consultation

              <FiArrowRight className="transition group-hover:translate-x-2"/>

            </Link>


          </div>


        </div>


      </div>


    </section>
  );
};


export default ContactIntro; 