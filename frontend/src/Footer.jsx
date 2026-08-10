import {
  FiArrowRight,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiLinkedin,
  FiSend,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-[#16304A] bg-[#030712]">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-[#081426] to-[#030712]" />

      <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-[140px]" />

      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Top CTA */}

        <div className="flex flex-col items-center justify-between gap-8 border-b border-[#16304A] py-14 text-center lg:flex-row lg:text-left">

          <div>

            <span className="text-xs uppercase tracking-[4px] text-cyan-300">
              READY FOR YOUR NEXT DRIVE?
            </span>

            <h2 className="mt-4 text-4xl font-black text-white">
              Experience Automotive Excellence.
            </h2>

          </div>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00E5FF] px-8 py-4 font-semibold text-white transition hover:scale-105 hover:shadow-[0_0_35px_rgba(0,229,255,.35)]"
          >
            Explore Cars
            <FiArrowRight className="transition group-hover:translate-x-2" />
          </Link>

        </div>

        {/* Main */}

        <div className="grid gap-14 py-20 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">

          {/* Brand */}

          <div>

            <Link
              to="/"
              className="text-5xl font-black tracking-wider text-white"
            >
              AUTORA
            </Link>

            <p className="mt-6 max-w-sm text-lg leading-8 text-[#8295AA]">
              A Higher Standard of Driving.
              Discover luxury, performance and innovation
              in one premium automotive marketplace.
            </p>

            <div className="mt-8 flex gap-4">

              {[
                FiFacebook,
                FiInstagram,
                FiTwitter,
                FiLinkedin,
              ].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#16304A] bg-[#081426] text-[#8295AA] transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#030712]"
                >
                  <Icon size={18} />
                </a>
              ))}

            </div>

          </div>
                    {/* Navigation */}

          <div>

            <h3 className="text-xl font-bold text-white">
              Navigation
            </h3>

            <div className="mt-6 flex flex-col gap-4">

              {[
                ["Home","/"],
                ["Shop","/shop"],
                ["Collections","/collections"],
                ["Brands","/brands"],
                ["Contact","/contact"],
              ].map(([name,path])=>(
                <Link
                  key={name}
                  to={path}
                  className="w-fit text-[#8295AA] transition hover:translate-x-1 hover:text-cyan-300"
                >
                  {name}
                </Link>
              ))}

            </div>

          </div>



          {/* Collections */}

          <div>

            <h3 className="text-xl font-bold text-white">
              Collections
            </h3>

            <div className="mt-6 flex flex-col gap-4">

              {[
                "Luxury",
                "Performance",
                "Electric",
                "SUV",
                "Sedan",
              ].map((category)=>(

                <Link
                  key={category}
                  to={`/shop?category=${encodeURIComponent(category)}`}
                  className="w-fit text-[#8295AA] transition hover:translate-x-1 hover:text-cyan-300"
                >
                  {category}
                </Link>

              ))}

            </div>

          </div>



          {/* Newsletter */}

          <div>

            <h3 className="text-xl font-bold text-white">
              Stay Updated
            </h3>

            <p className="mt-5 leading-7 text-[#8295AA]">
              Subscribe to receive the latest arrivals,
              exclusive collections and automotive news.
            </p>

            <form className="mt-8">

              <div className="flex overflow-hidden rounded-full border border-[#16304A] bg-[#081426]">

                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-transparent px-6 py-4 text-white outline-none placeholder:text-[#8295AA]"
                />

                <button
                  type="submit"
                  className="flex h-14 w-16 items-center justify-center bg-gradient-to-r from-[#2563EB] to-[#00E5FF] text-white transition hover:brightness-110"
                >
                  <FiSend size={18}/>
                </button>

              </div>

            </form>

          </div>

        </div>



        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-5 border-t border-[#16304A] py-8 text-sm text-[#8295AA] md:flex-row">

          <p>
            © {new Date().getFullYear()} AUTORA. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">

            <Link
              to="/privacy"
              className="transition hover:text-cyan-300"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="transition hover:text-cyan-300"
            >
              Terms of Service
            </Link>

            <Link
              to="/cookies"
              className="transition hover:text-cyan-300"
            >
              Cookies
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;