import { Link } from "react-router-dom";
import {
  FiHeart,
  FiArrowRight,
  FiZap,
  FiCalendar,
} from "react-icons/fi";

const FeaturedCarCard = ({
  car,
  basePath = "/shop",
}) => {
  if (!car) return null;

  let image =
    car.images?.[0] ||
    car.image ||
    "https://placehold.co/900x600/081426/FFFFFF?text=AUTORA";

  // Şəkil localhost/uploads qovluğundadırsa
  if (
    image &&
    !image.startsWith("http") &&
    !image.startsWith("data:")
  ) {
    image = `http://localhost:5000/uploads/${image.replace(
      /^uploads\//,
      ""
    )}`;
  }

  return (
    <Link
      to={`${basePath}/${car._id}`}
      className="group overflow-hidden rounded-[30px]
      border border-[#16304A]
      bg-[#081426]/70
      backdrop-blur-xl
      transition-all duration-500
      hover:-translate-y-2
      hover:border-cyan-400/40
      hover:shadow-[0_20px_60px_rgba(0,229,255,.15)]"
    >
      {/* Image */}

      <div className="relative h-[260px] overflow-hidden">

        <img
          src={image}
          alt={car.name}
          onError={(e) => {
            e.target.src =
              "https://placehold.co/900x600/081426/FFFFFF?text=AUTORA";
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#081426] via-transparent to-transparent" />

        {/* Favorite */}

        <button
          type="button"
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full
          border border-white/10
          bg-black/30
          text-white
          backdrop-blur-xl
          transition
          hover:bg-cyan-500"
          onClick={(e) => e.preventDefault()}
        >
          <FiHeart />
        </button>

        {/* Brand */}

        <span
          className="absolute left-5 top-5 rounded-full
          bg-cyan-400/15
          border border-cyan-400/20
          px-4 py-2
          text-xs
          uppercase
          tracking-[3px]
          text-cyan-300"
        >
          {car.brand}
        </span>

      </div>

      {/* Content */}

      <div className="p-7">

        <h3
          className="text-2xl font-bold text-white
          transition group-hover:text-cyan-300"
        >
          {car.name}
        </h3>

        <p className="mt-3 line-clamp-2 text-[#8295AA]">
          {car.description}
        </p>

        {/* Specs */}

        <div className="mt-6 flex flex-wrap gap-3">

          {car.category && (
            <div className="flex items-center gap-2 rounded-full bg-[#0D1B2A] px-4 py-2 text-sm text-white">

              <FiZap />

              {car.category}

            </div>
          )}

          {car.year && (
            <div className="flex items-center gap-2 rounded-full bg-[#0D1B2A] px-4 py-2 text-sm text-white">

              <FiCalendar />

              {car.year}

            </div>
          )}

        </div>

        {/* Footer */}

        <div className="mt-8 flex items-center justify-between">

          <div>

            <p className="text-sm text-[#8295AA]">
              Starting From
            </p>

            <h2 className="mt-1 text-3xl font-black text-white">
              ${car.price?.toLocaleString()}
            </h2>

          </div>

          <div
            className="flex h-12 w-12 items-center justify-center rounded-full
            bg-gradient-to-r
            from-[#2563EB]
            to-[#00E5FF]
            text-white
            transition
            group-hover:scale-110"
          >
            <FiArrowRight />
          </div>

        </div>

      </div>

    </Link>
  );
};

export default FeaturedCarCard;