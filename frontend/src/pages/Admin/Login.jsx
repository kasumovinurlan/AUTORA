import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginAdmin } from "../../services/authservices";


const Login = () => {

  const navigate = useNavigate();


  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });


  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      setLoading(true);
      setError("");


      const data = await loginAdmin(formData);


      localStorage.setItem(
        "token",
        data.token
      );


      localStorage.setItem(
        "admin",
        JSON.stringify(data.admin)
      );


      navigate("/admin/dashboard");


    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Login failed"
      );

    } finally {

      setLoading(false);

    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030712]">


      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-[#16304A] bg-[#081426] p-8"
      >


        <h1 className="mb-8 text-3xl font-black text-white">
          AUTORA Admin
        </h1>


        {error && (
          <p className="mb-4 text-red-400">
            {error}
          </p>
        )}


        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="mb-4 w-full rounded-xl bg-[#030712] p-4 text-white outline-none"
        />


        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="mb-6 w-full rounded-xl bg-[#030712] p-4 text-white outline-none"
        />


        <button
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#00E5FF] py-4 font-bold text-black"
        >

          {loading ? "Loading..." : "Login"}

        </button>


      </form>


    </div>
  );
};


export default Login;