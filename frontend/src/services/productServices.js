import API from "../api/axios";


// GET PRODUCTS

export const getProducts = async (params) => {
  const response = await API.get(
    "/products",
    {
      params,
    }
  );

  return response.data;
};

export const getProductById = async (id) => {
  const response = await API.get(`/products/${id}`);
  return response.data;
};


// CREATE

export const createProduct = async (data) => {
  const response = await API.post(
    "/products",
    data
  );

  return response.data;
};


// UPDATE

export const updateProduct = async (
  id,
  data
) => {
  const response = await API.put(
    `/products/${id}`,
    data
  );

  return response.data;
};


// DELETE

export const deleteProduct = async (id) => {
  const response = await API.delete(
    `/products/${id}`
  );

  return response.data;
};


// DASHBOARD STATS

export const getDashboardStats = async () => {
  const response = await API.get(
    "/products/stats/dashboard"
  );

  return response.data;
};