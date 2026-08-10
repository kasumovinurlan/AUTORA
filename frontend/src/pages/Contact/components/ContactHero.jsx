import { useState } from "react";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiSend,
  FiFacebook,
  FiInstagram,
  FiTwitter,
} from "react-icons/fi";

const ContactHero = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend API
    console.log(formData);
  };

  return (
    <section className="bg-[#030712] py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[5px] text-cyan-300">
            GET IN TOUCH
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">

            We'd Love To
            <span className="text-cyan-400"> Hear From You</span>

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-[#8295AA] leading-8">
            Contact our automotive specialists and we'll help you
            find the perfect vehicle.
          </p>

        </div>

        <div className="grid gap-10 lg:grid-cols-[420px_1fr]">

          {/* Left */}

          <div className="space-y-6">

            <div className="rounded-[30px] border border-[#16304A] bg-[#081426]/80 p-7 backdrop-blur-xl">

              <div className="flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10">

                  <FiPhone className="text-3xl text-cyan-300"/>

                </div>

                <div>

                  <p className="text-sm uppercase tracking-[4px] text-[#8295AA]">
                    Phone
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    +994 50 123 45 67
                  </h3>

                </div>

              </div>

            </div>

            <div className="rounded-[30px] border border-[#16304A] bg-[#081426]/80 p-7 backdrop-blur-xl">

              <div className="flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10">

                  <FiMail className="text-3xl text-cyan-300"/>

                </div>

                <div>

                  <p className="text-sm uppercase tracking-[4px] text-[#8295AA]">
                    Email
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    hello@autora.com
                  </h3>

                </div>

              </div>

            </div>

            <div className="rounded-[30px] border border-[#16304A] bg-[#081426]/80 p-7 backdrop-blur-xl">

              <div className="flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10">

                  <FiMapPin className="text-3xl text-cyan-300"/>

                </div>

                <div>

                  <p className="text-sm uppercase tracking-[4px] text-[#8295AA]">
                    Location
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    Baku, Azerbaijan
                  </h3>

                </div>

              </div>

            </div>

            <div className="rounded-[30px] border border-[#16304A] bg-[#081426]/80 p-7 backdrop-blur-xl">

              <div className="flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10">

                  <FiClock className="text-3xl text-cyan-300"/>

                </div>

                <div>

                  <p className="text-sm uppercase tracking-[4px] text-[#8295AA]">
                    Working Hours
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    Mon - Fri / 09:00 - 18:00
                  </h3>

                </div>

              </div>

            </div>

            <div className="rounded-[30px] border border-[#16304A] bg-[#081426]/80 p-7 backdrop-blur-xl">

              <p className="mb-6 text-sm uppercase tracking-[4px] text-[#8295AA]">
                Follow Us
              </p>

              <div className="flex gap-4">

                <button className="flex h-14 w-14 items-center justify-center rounded-full border border-[#16304A] text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/10">
                  <FiFacebook size={22}/>
                </button>

                <button className="flex h-14 w-14 items-center justify-center rounded-full border border-[#16304A] text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/10">
                  <FiInstagram size={22}/>
                </button>

                <button className="flex h-14 w-14 items-center justify-center rounded-full border border-[#16304A] text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/10">
                  <FiTwitter size={22}/>
                </button>

              </div>

            </div>

          </div>

          {/* Right */}

          <form
            onSubmit={handleSubmit}
            className="rounded-[35px] border border-[#16304A] bg-[#081426]/80 p-10 backdrop-blur-xl"
          >
                      <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-3 block text-sm text-[#8295AA]">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-2xl border border-[#16304A] bg-[#030712] px-5 py-4 text-white outline-none transition placeholder:text-[#536273] focus:border-cyan-400"
                />

              </div>


              <div>

                <label className="mb-3 block text-sm text-[#8295AA]">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-2xl border border-[#16304A] bg-[#030712] px-5 py-4 text-white outline-none transition placeholder:text-[#536273] focus:border-cyan-400"
                />

              </div>

            </div>


            <div className="mt-6">

              <label className="mb-3 block text-sm text-[#8295AA]">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What can we help you with?"
                className="w-full rounded-2xl border border-[#16304A] bg-[#030712] px-5 py-4 text-white outline-none transition placeholder:text-[#536273] focus:border-cyan-400"
              />

            </div>


            <div className="mt-6">

              <label className="mb-3 block text-sm text-[#8295AA]">
                Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                placeholder="Write your message..."
                className="w-full resize-none rounded-2xl border border-[#16304A] bg-[#030712] px-5 py-4 text-white outline-none transition placeholder:text-[#536273] focus:border-cyan-400"
              />

            </div>


            <button
              type="submit"
              className="group mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00E5FF] py-5 font-semibold text-white transition duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(0,229,255,.35)]"
            >

              Send Message

              <FiSend className="transition group-hover:translate-x-1" />

            </button>


          </form>


        </div>


      </div>

      

    </section>
  );
};


export default ContactHero;