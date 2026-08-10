import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  createProduct,
  updateProduct,
  getProductById,
} from "../../../services/productServices";

const brands = [
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Porsche",
  "Ferrari",
  "Bentley",
  "Rolls-Royce",
  "Land-Rover",
  "Toyota",
  "Hyundai",
  "Kia",
  "Volkswagen"
];

const categories = [
  "SUV",
  "Sedan",
  "Coupe",
  "Hatchback",
  "Electric",
  "Luxury",
];

const ProductForm = ({ mode }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = mode === "edit";

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    image: "",
    price: "",
    oldPrice: "",
    stock: "",
    fuel: "",
    mileage: "",
    year: "",
    engine: "",
    horsepower: "",
    color: "",
    featured: false,
    description: "",
  });

  useEffect(() => {
  if (!isEdit || !id) return;

  const loadProduct = async () => {
    try {
      setLoading(true);

      const data = await getProductById(id);

      const product = data.product || data;

      setFormData({
        name: product.name || "",
        brand: product.brand || "",
        category: product.category || "",
        image: product.image || "",
        price: product.price ?? "",
        oldPrice: product.oldPrice ?? "",
        stock: product.stock ?? "",
        fuel: product.fuel || "",
        mileage: product.mileage ?? "",
        year: product.year ?? "",
        engine: product.engine || "",
        horsepower: product.horsepower ?? "",
        color: product.color || "",
        featured: product.featured || false,
        description: product.description || "",
      });

    } catch (error) {
      console.log("Failed to load product:", error);
    } finally {
      setLoading(false);
    }
  };

  loadProduct();
}, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      if (isEdit) {
         await updateProduct(id, formData);
      } else {
         await createProduct(formData);
      }

      navigate("/admin/products");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-3xl font-bold text-white">

            {isEdit ? "Edit Vehicle" : "Add Vehicle"}

          </h1>

          <p className="text-slate-400 mt-2">

            {isEdit
              ? "Update vehicle information."
              : "Create a new vehicle."}

          </p>

        </div>

        <Link
          to="/admin/products"
          className="flex items-center gap-2 px-5 py-3 rounded-xl border border-[#1A2A40] text-white hover:border-cyan-400 transition"
        >

          <ArrowLeft size={18} />

          Back

        </Link>

      </div>

      <form onSubmit={handleSubmit}>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left */}

          <div className="rounded-2xl bg-[#0B1624] border border-[#1A2A40] p-6 space-y-5">

            <h2 className="text-xl font-semibold text-white">
              Vehicle Information
            </h2>

            {/* Name */}

            <div>

              <label className="text-sm text-slate-300 block mb-2">
                Vehicle Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="BMW M4 Competition"
                className="w-full bg-[#08111F] border border-[#1A2A40] rounded-xl px-4 py-3 outline-none text-white focus:border-cyan-400"
              />

            </div>

            {/* Brand */}

            <div>

              <label className="text-sm text-slate-300 block mb-2">
                Brand
              </label>

              <select
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className="w-full bg-[#08111F] border border-[#1A2A40] rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
              >

                <option value="">
                  Select Brand
                </option>

                {brands.map((brand) => (

                  <option
                    key={brand}
                    value={brand}
                  >
                    {brand}
                  </option>

                ))}

              </select>

            </div>

            {/* Category */}

            <div>

              <label className="text-sm text-slate-300 block mb-2">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-[#08111F] border border-[#1A2A40] rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
              >

                <option value="">
                  Select Category
                </option>

                {categories.map((category) => (

                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>

                ))}

              </select>

            </div>

            {/* Image */}

            <div>

              <label className="text-sm text-slate-300 block mb-2">
                Image Path
              </label>

              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="/images/cars/bmw-m4.webp"
                className="w-full bg-[#08111F] border border-[#1A2A40] rounded-xl px-4 py-3 outline-none text-white focus:border-cyan-400"
              />

            </div>
                        {/* Price */}

            <div className="grid grid-cols-2 gap-5">

              <div>

                <label className="block mb-2 text-sm text-slate-300">
                  Price ($)
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block mb-2 text-sm text-slate-300">
                  Old Price ($)
                </label>

                <input
                  type="number"
                  name="oldPrice"
                  value={formData.oldPrice}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

              </div>

            </div>

            {/* Stock */}

            <div>

              <label className="block mb-2 text-sm text-slate-300">
                Stock
              </label>

              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
              />

            </div>

            {/* Specifications */}

            <div className="grid grid-cols-2 gap-5">

              <div>

                <label className="block mb-2 text-sm text-slate-300">
                  Fuel
                </label>

                <input
                  type="text"
                  name="fuel"
                  value={formData.fuel}
                  onChange={handleChange}
                  placeholder="Petrol"
                  className="w-full rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block mb-2 text-sm text-slate-300">
                  Mileage
                </label>

                <input
                  type="number"
                  name="mileage"
                  value={formData.mileage}
                  onChange={handleChange}
                  placeholder="25000"
                  className="w-full rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block mb-2 text-sm text-slate-300">
                  Year
                </label>

                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="2024"
                  className="w-full rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block mb-2 text-sm text-slate-300">
                  Engine
                </label>

                <input
                  type="text"
                  name="engine"
                  value={formData.engine}
                  onChange={handleChange}
                  placeholder="3.0L Twin Turbo"
                  className="w-full rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block mb-2 text-sm text-slate-300">
                  Horsepower
                </label>

                <input
                  type="number"
                  name="horsepower"
                  value={formData.horsepower}
                  onChange={handleChange}
                  placeholder="510"
                  className="w-full rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block mb-2 text-sm text-slate-300">
                  Color
                </label>

                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  placeholder="Black"
                  className="w-full rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />

              </div>

            </div>

          </div>

          {/* Right Side başlayır */}

          <div className="rounded-2xl border border-[#1A2A40] bg-[#0B1624] p-6">
              <h2 className="mb-6 text-xl font-semibold text-white">
    Additional Information
  </h2>

  {/* Image Preview */}

  <div>

    <label className="mb-2 block text-sm text-slate-300">
      Image Preview
    </label>

    <div className="flex h-64 items-center justify-center overflow-hidden rounded-xl border border-[#1A2A40] bg-[#08111F]">

      {formData.image ? (
        <img
          src={formData.image}
          alt={formData.name}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.target.src = "/images/no-image.png";
          }}
        />
      ) : (
        <span className="text-slate-500">
          No Image Selected
        </span>
      )}

    </div>

  </div>

  {/* Description */}

  <div className="mt-6">

    <label className="mb-2 block text-sm text-slate-300">
      Description
    </label>

    <textarea
      name="description"
      value={formData.description}
      onChange={handleChange}
      rows={8}
      placeholder="Vehicle description..."
      className="w-full resize-none rounded-xl border border-[#1A2A40] bg-[#08111F] px-4 py-3 text-white outline-none focus:border-cyan-400"
    />

  </div>

  {/* Featured */}

  <div className="mt-6 flex items-center justify-between rounded-xl border border-[#1A2A40] bg-[#08111F] p-4">

    <div>

      <h3 className="text-white font-medium">
        Featured Vehicle
      </h3>

      <p className="text-sm text-slate-400 mt-1">
        Show this vehicle in the Featured section.
      </p>

    </div>

    <input
      type="checkbox"
      name="featured"
      checked={formData.featured}
      onChange={handleChange}
      className="h-5 w-5 accent-cyan-400"
    />

  </div>

</div>

{/* Buttons */}

<div className="col-span-2 flex justify-end gap-4">

  <Link
    to="/admin/products"
    className="rounded-xl border border-[#1A2A40] px-6 py-3 text-white transition hover:border-red-400"
  >
    Cancel
  </Link>

  <button
    type="submit"
    disabled={loading}
    className="flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
  >
    <Save size={18} />

    {loading
      ? "Saving..."
      : isEdit
      ? "Update Vehicle"
      : "Add Vehicle"}
  </button>

</div>

        </div>

      </form>

    </div>
  );
};

export default ProductForm;