import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const ProductCard = ({ car }) => {
  if (!car) return null;

  const {
    _id,
    name,
    price,
    brand,
    category,
    image,
    featured,
  } = car;

  const imageUrl =
    image ||
    "https://placehold.co/900x600/081426/F1F7FF?text=AUTORA";

  return (
    <article className="group overflow-hidden rounded-[28px] border border-[#16304A] bg-[#081426] transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_25px_70px_rgba(0,229,255,.18)]">

      {/* Image */}

      <div className="relative h-[240px] overflow-hidden bg-gradient-to-b from-[#0B1624] to-[#030712]">

        {featured && (
          <span className="absolute left-5 top-5 z-20 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00E5FF] px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-white">
            Featured
          </span>
        )}

        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#081426] via-transparent to-transparent" />

      </div>

      {/* Content */}

      <div className="p-6">

  <p className="text-xs uppercase tracking-[3px] text-cyan-300">

    {brand}

  </p>

  <div className="mt-2 flex items-start justify-between gap-3">

    <div>

      <h3 className="line-clamp-1 text-2xl font-bold text-white">

        {name}

      </h3>

      <span className="mt-2 inline-block rounded-full border border-[#16304A] bg-[#030712] px-3 py-1 text-xs text-slate-300">

        {category}

      </span>

    </div>

    <Link
      to={`/shop/${_id}`}
      className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#00E5FF] text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(0,229,255,.35)]"
    >
      <FiArrowRight size={20} />
    </Link>

  </div>

  <p className="mt-5 text-3xl font-black text-cyan-400">

    ${price?.toLocaleString()}

  </p>

</div>

    </article>
  );
};

export default ProductCard;