import { ArrowUpRight } from "lucide-react";

const StatCard = ({ title, value, icon }) => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1A2A40] bg-[#0B1624] p-6 transition-all duration-300 hover:border-cyan-400 hover:-translate-y-1">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-slate-400">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            {value}
          </h2>

        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">

          {icon}

        </div>

      </div>

      <div className="mt-6 flex items-center gap-2 text-xs text-emerald-400">

        <ArrowUpRight size={15} />

        Ready for backend

      </div>

    </div>
  );
};

export default StatCard;