import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { getProducts } from "../../../services/productServices";

const FeaturedCollection = () => {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    loadCollections();
  }, []);

  const loadCollections = async () => {
  try {
    const data = await getProducts();
    const products = data.products || data;

    if (!Array.isArray(products)) {
      setCollections([]);
      return;
    }

    const grouped = {};

    products.forEach((car) => {
      if (!car.category) return;

      // Şəkil URL-ni düzəlt
      let image =
        car.images?.[0] ||
        car.image ||
        "https://placehold.co/800x600/081426/ffffff?text=AUTORA";

      // Əgər tam URL deyilsə localhost əlavə et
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

      if (!grouped[car.category]) {
        grouped[car.category] = {
          category: car.category,
          image,
          total: 1,
        };
      } else {
        grouped[car.category].total++;
      }
    });

    setCollections(Object.values(grouped));
  } catch (err) {
    console.log(err);
    setCollections([]);
  }
};

  return (
    <section className="bg-[#030712] py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs uppercase tracking-[4px] text-cyan-300">
            FEATURED COLLECTIONS
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            Explore Our
            <span className="text-cyan-400"> Collections</span>
          </h2>

          <p className="mt-6 text-[#8295AA] max-w-2xl mx-auto">
            Browse vehicles by category and discover the perfect driving experience.
          </p>

        </div>

        <div className="grid gap-7 lg:grid-cols-3">

  {collections.map((item,index)=>(

    <Link
      key={item.category}
      to={`/shop?category=${encodeURIComponent(item.category)}`}
      className={`
      group relative overflow-hidden rounded-[34px]
      border border-[#16304A]
      bg-[#081426]
      transition-all duration-500
      hover:-translate-y-2
      hover:border-cyan-400/40
      hover:shadow-[0_25px_70px_rgba(0,229,255,.18)]
      ${index===0
        ? "h-[650px] lg:col-span-2 lg:row-span-2"
        : "h-[310px]"
      }
      `}
    >

      <img
  src={item.image}
  alt={item.category}
  onError={(e) => {
    e.target.src =
      "https://placehold.co/800x600/081426/ffffff?text=AUTORA";
  }}
  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
/>

      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/30 to-transparent"/>

      <div className="absolute inset-0 bg-cyan-400/0 transition duration-500 group-hover:bg-cyan-400/5"/>

      <div className="absolute bottom-0 left-0 w-full p-8">

        <span className="text-xs uppercase tracking-[4px] text-cyan-300">
          {item.total} Vehicles
        </span>

        <h3 className={`
          mt-4 font-black text-white
          ${index===0 ? "text-6xl" : "text-3xl"}
        `}>
          {item.category}
        </h3>

        <div className="mt-6 flex items-center gap-3 text-cyan-300 transition-all duration-300 group-hover:gap-5">
          Explore Collection
          <FiArrowRight/>
        </div>

      </div>

    </Link>

  ))}

</div>

      </div>

    </section>
  );
};

export default FeaturedCollection;