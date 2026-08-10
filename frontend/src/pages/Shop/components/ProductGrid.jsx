import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import ProductCard from "./ProductCard";
import { getProducts } from "../../../services/productServices";

const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  useEffect(() => {
  loadProducts();
}, [searchParams]);

  const loadProducts = async () => {
    try {
      setLoading(true);

      const data = await getProducts({
  search: searchParams.get("search") || "",
  brand: searchParams.get("brand") || "",
  category: searchParams.get("category") || "",
  fuel: searchParams.get("fuel") || "",
  price: searchParams.get("price") || "",
});

setProducts(data.products || data);
    } catch (error) {
      console.log(error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative bg-[#030712] pb-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Loading */}

        {loading && (
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="h-[430px] animate-pulse rounded-[28px] border border-[#16304A] bg-[#081426]/70"
              />
            ))}
          </div>
        )}

        {/* Products */}

        {!loading && products.length > 0 && (
          <>
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  car={product}
                />
              ))}
            </div>

            <div className="mt-20 flex justify-center">
              <button className="group inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-gradient-to-r from-[#2563EB] to-[#00E5FF] px-10 py-5 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_45px_rgba(0,229,255,.35)]">
                Load More Vehicles
              </button>
            </div>
          </>
        )}

        {/* Empty */}

        {!loading && products.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-[30px] border border-dashed border-[#16304A] py-24">
            <h3 className="text-3xl font-bold text-white">
              No Vehicles Found
            </h3>

            <p className="mt-4 max-w-lg text-center text-[#8295AA]">
              Start by adding vehicles from the admin panel.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;