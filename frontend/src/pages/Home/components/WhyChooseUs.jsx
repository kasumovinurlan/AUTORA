import {
  FiShield,
  FiAward,
  FiHeadphones,
  FiTruck,
} from "react-icons/fi";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FiShield size={26} />,
      title: "Verified Vehicles",
      desc: "Every vehicle is carefully inspected to ensure premium quality and reliability.",
    },
    {
      icon: <FiAward size={26} />,
      title: "Luxury Selection",
      desc: "Hand-picked performance, luxury and exclusive vehicles from trusted brands.",
    },
    {
      icon: <FiHeadphones size={26} />,
      title: "Dedicated Support",
      desc: "Our automotive specialists are ready to assist before and after your purchase.",
    },
    {
      icon: <FiTruck size={26} />,
      title: "Fast Delivery",
      desc: "Secure and reliable vehicle delivery with complete peace of mind.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#030712] py-28">

      <div className="absolute inset-0 bg-gradient-to-b from-[#081426] via-[#030712] to-[#081426]" />
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-cyan-400/10 blur-[120px]" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs tracking-[4px] text-cyan-300 uppercase">
            WHY AUTORA
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            Why Drivers
            <span className="text-cyan-400"> Choose AUTORA</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#8295AA]">
            We combine premium vehicles, trusted dealerships and exceptional
            customer service to deliver an unmatched automotive experience.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((item) => (
            <div
              key={item.title}
              className="group rounded-[30px] border border-[#16304A] bg-[#081426]/80 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(0,229,255,.15)]"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 transition group-hover:bg-cyan-400 group-hover:text-[#030712]">
                {item.icon}
              </div>

              <h3 className="mt-8 text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-[#8295AA]">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;