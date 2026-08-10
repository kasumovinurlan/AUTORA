import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Edit, Trash2, ImageOff } from "lucide-react";

import {
  getProducts,
  deleteProduct,
} from "../../../services/productServices";

const ProductTable = () => {
  // Backend gələndə API-dən gələcək
  const navigate = useNavigate();

const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  loadProducts();
}, []);

const loadProducts = async () => {
  try {
    setLoading(true);

    const data = await getProducts();

    setProducts(data.products || []);

  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Delete this vehicle?"
  );

  if (!confirmDelete) return;

  try {

    await deleteProduct(id);

    loadProducts();

  } catch (error) {
    console.log(error);
  }
};
if (loading) {
  return (
    <div className="rounded-2xl border border-[#1A2A40] bg-[#0B1624] p-10 text-center text-white">
      Loading...
    </div>
  );
}

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1A2A40] bg-[#0B1624]">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="border-b border-[#1A2A40] bg-[#101C2C]">

            <tr>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Image
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Name
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Brand
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Category
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Price
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                Stock
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-slate-300">
                Status
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-slate-300">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {products.length === 0 ? (
              <tr>

                <td
                  colSpan={8}
                  className="py-20 text-center"
                >

                  <div className="flex flex-col items-center gap-4">

                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#101C2C]">

                      <ImageOff
                        size={30}
                        className="text-slate-500"
                      />

                    </div>

                    <h3 className="text-xl font-semibold text-white">
                      No Products Found
                    </h3>

                    <p className="text-slate-500">
                      Start by adding your first vehicle.
                    </p>

                  </div>

                </td>

              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product._id}
                  className="border-b border-[#16263D] hover:bg-[#101C2C] transition"
                >

                  <td className="px-6 py-4">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-16 w-24 rounded-lg object-cover"
                    />

                  </td>

                  <td className="px-6 py-4 text-white">
                    {product.name}
                  </td>

                  <td className="px-6 py-4 text-slate-300">
                    {product.brand}
                  </td>

                  <td className="px-6 py-4 text-slate-300">
                    {product.category}
                  </td>

                  <td className="px-6 py-4 text-cyan-400 font-semibold">
                    ${product.price}
                  </td>

                  <td className="px-6 py-4 text-white">
                    {product.stock}
                  </td>

                  <td className="px-6 py-4 text-center">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        product.stock > 0
                          ? "bg-green-500/15 text-green-400"
                          : "bg-red-500/15 text-red-400"
                      }`}
                    >
                      {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <div className="flex justify-center gap-3">

                      <button
  onClick={() =>
    navigate(`/admin/products/edit/${product._id}`)
  }
  className="rounded-lg bg-blue-500/15 p-2 text-blue-400 transition hover:bg-blue-500 hover:text-white"
>

                        <Edit size={18} />

                      </button>

                      <button
  onClick={() =>
    handleDelete(product._id)
  }
  className="rounded-lg bg-red-500/15 p-2 text-red-400 transition hover:bg-red-500 hover:text-white"
>
                        <Trash2 size={18} />

                      </button>

                    </div>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ProductTable;