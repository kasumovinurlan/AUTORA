import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FiSearch,
  FiChevronDown,
  FiRotateCcw,
  FiArrowRight,
} from "react-icons/fi";

const ShopFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [brand, setBrand] = useState(
    searchParams.get("brand") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || ""
  );

  const [fuel, setFuel] = useState(
    searchParams.get("fuel") || ""
  );

  const [price, setPrice] = useState(
    searchParams.get("price") || ""
  );

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setBrand(searchParams.get("brand") || "");
    setCategory(searchParams.get("category") || "");
    setFuel(searchParams.get("fuel") || "");
    setPrice(searchParams.get("price") || "");
  }, [searchParams]);

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (brand) params.set("brand", brand);
    if (category) params.set("category", category);
    if (fuel) params.set("fuel", fuel);
    if (price) params.set("price", price);

    setSearchParams(params);
  };

  const handleReset = () => {
    setSearch("");
    setBrand("");
    setCategory("");
    setFuel("");
    setPrice("");

    setSearchParams({});
  };

  const handlePopular = (value) => {
    const params = new URLSearchParams(searchParams);

    params.set("category", value);

    setCategory(value);

    setSearchParams(params);
  };

  return (
    <section className="relative bg-[#030712] pb-20">

      <div className="mx-auto max-w-7xl px-6">

        <div className="overflow-hidden rounded-[34px] border border-[#16304A] bg-white/5 shadow-[0_25px_80px_rgba(0,0,0,.35)] backdrop-blur-2xl">

          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[#16304A] px-8 py-6">

            <div>

              <p className="text-xs uppercase tracking-[5px] text-cyan-300">
                FILTER VEHICLES
              </p>

              <h2 className="mt-2 text-3xl font-black text-white">
                Refine Your Search
              </h2>

            </div>

            <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-6 py-3 text-sm font-semibold text-cyan-300">
              Premium Collection
            </div>

          </div>

          <div className="p-8">

            <div className="relative">

              <FiSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-xl text-cyan-300" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by brand, model..."
                className="h-16 w-full rounded-2xl border border-[#16304A] bg-[#081426]/70 pl-16 pr-6 text-white outline-none transition focus:border-cyan-400 placeholder:text-[#8295AA]"
              />

            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="h-16 rounded-2xl border border-[#16304A] bg-[#081426] px-5 text-white outline-none"
              >
                <option value="">All Brands</option>
                <option>BMW</option>
                <option>Mercedes-Benz</option>
                <option>Audi</option>
                <option>Porsche</option>
                <option>Lamborghini</option>
                <option>Ferrari</option>
              </select>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-16 rounded-2xl border border-[#16304A] bg-[#081426] px-5 text-white outline-none"
              >
                <option value="">All Categories</option>
                <option>SUV</option>
                <option>Sedan</option>
                <option>Coupe</option>
                <option>Luxury</option>
                <option>Electric</option>
              </select>

              <select
                value={fuel}
                onChange={(e) => setFuel(e.target.value)}
                className="h-16 rounded-2xl border border-[#16304A] bg-[#081426] px-5 text-white outline-none"
              >
                <option value="">All Fuel Types</option>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Hybrid</option>
                <option>Electric</option>
              </select>

              <select
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="h-16 rounded-2xl border border-[#16304A] bg-[#081426] px-5 text-white outline-none"
              >
                <option value="">Any Price</option>
                <option value="50000">Under $50,000</option>
                <option value="100000">Under $100,000</option>
                <option value="150000">Under $150,000</option>
                <option value="250000">Above $150,000</option>
              </select>

            </div>
                        {/* Popular Searches */}

            <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

              <div>

                <p className="mb-4 text-sm uppercase tracking-[3px] text-[#8295AA]">
                  Popular Searches
                </p>

                <div className="flex flex-wrap gap-3">

                  {[
                    "SUV",
                    "Sedan",
                    "Electric",
                    "Luxury",
                    "Performance",
                    "Coupe",
                  ].map((item) => (

                    <button
                      key={item}
                      onClick={() => handlePopular(item)}
                      className={`rounded-full border px-5 py-2 text-sm transition-all duration-300
                      ${
                        category === item
                          ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                          : "border-[#16304A] bg-[#081426]/70 text-[#F1F7FF] hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-300"
                      }`}
                    >
                      {item}
                    </button>

                  ))}

                </div>

              </div>

              {/* Buttons */}

              <div className="flex flex-wrap gap-4">

                <button
                  onClick={handleReset}
                  className="flex items-center gap-3 rounded-2xl border border-[#16304A] px-6 py-4 text-white transition-all duration-300 hover:border-cyan-400 hover:text-cyan-300"
                >
                  <FiRotateCcw />

                  Reset

                </button>

                <button
                  onClick={handleSearch}
                  className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#00E5FF] px-10 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,229,255,.35)]"
                >
                  Search Cars

                  <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ShopFilter;