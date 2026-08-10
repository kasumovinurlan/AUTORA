import { FiGrid, FiLayout } from "react-icons/fi";

const InventorySection = () => {
  return (
    <section className="relative bg-[#030712] py-20">

      <div className="mx-auto max-w-7xl px-6">

        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">

          {/* Left */}

          <div>

            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[5px] text-cyan-300">

              Featured Inventory

            </span>

            <h2 className="mt-6 text-5xl font-black text-white">

              Premium

              <span className="block bg-gradient-to-r from-[#2563EB] to-[#00E5FF] bg-clip-text text-transparent">

                Vehicle Collection

              </span>

            </h2>

            <p className="mt-6 max-w-2xl leading-8 text-[#8295AA]">

              Browse carefully selected luxury, performance,
              electric and family vehicles from trusted dealerships.

            </p>

          </div>

          {/* Right */}

          <div className="flex items-center gap-4">

            <div className="rounded-2xl border border-[#16304A] bg-[#081426]/70 px-8 py-5 text-center">

              <h3 className="text-3xl font-black text-white">

                524

              </h3>

              <p className="mt-2 text-sm uppercase tracking-[3px] text-[#8295AA]">

                Vehicles

              </p>

            </div>

            <button className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition hover:border-cyan-400">

              <FiGrid size={22} />

            </button>

            <button className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#16304A] bg-[#081426]/70 text-white transition hover:border-cyan-400">

              <FiLayout size={22} />

            </button>
                        {/* View Toggle */}

          </div>

        </div>

        {/* Divider */}

        <div className="relative mt-14">

          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#16304A] to-transparent" />

          <div className="absolute left-1/2 top-1/2 h-3 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/30 blur-2xl" />

        </div>

      </div>

    </section>
  );
};

export default InventorySection;