import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Shop from "../pages/Shop/Shop";
import Brand from "../pages/Brand/Brand";
import Collection from "../pages/Collection/Collection";
import Contact from "../pages/Contact/Contact";
import ProductDetails from "../ProductDetails";

import AdminLayout from "../pages/Admin/components/AdminLayout";
import Dashboard from "../pages/Admin/Dashboard";
import Products from "../pages/Admin/Products";
import ProductForm from "../pages/Admin/components/ProductForm";
import Login from "../pages/Admin/Login";

import ProtectedRoute from "../pages/Admin/components/ProtectedRoute";


const AppRouter = () => {
  return (
    <Routes>

      {/* Website */}

      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/shop/:id" element={<ProductDetails />} />
      <Route path="/brands" element={<Brand />} />
      <Route path="/collections" element={<Collection />} />
      <Route path="/contact" element={<Contact />} />


      {/* Admin Login */}

      <Route path="/admin/login" element={<Login />} />

      {/* Protected Admin */}

      <Route path="/admin" element={
          <ProtectedRoute>
        <AdminLayout />
          </ProtectedRoute>}>
        <Route path="dashboard" element={<Dashboard />}/>
        <Route path="products" element={<Products />} />
        <Route
  path="products/add"
  element={<ProductForm mode="add" />}
/>

<Route
  path="products/edit/:id"
  element={<ProductForm mode="edit" />}
/>


      </Route>


    </Routes>
  );
};

export default AppRouter;