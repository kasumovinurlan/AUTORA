import Product from "../models/Product.js";

// CREATE PRODUCT

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      brand,
      category,
      image,
      price,
      oldPrice,
      stock,
      year,
      mileage,
      fuel,
      engine,
      horsepower,
      color,
      featured,
      description,
    } = req.body;

    const product = await Product.create({
      name,
      brand,
      category,
      image,
      price,
      oldPrice,
      stock,
      year,
      mileage,
      fuel,
      engine,
      horsepower,
      color,
      featured,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Vehicle created successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// GET ALL PRODUCTS

// GET ALL PRODUCTS WITH SEARCH FILTER PAGINATION

export const getProducts = async (req, res) => {
  try {
    const {
      search,
      brand,
      category,
      featured,
      page = 1,
      limit,
    } = req.query;


    let query = {};


    // SEARCH
    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          brand: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }


    // BRAND FILTER
    if (brand) {
      query.brand = brand;
    }


    // CATEGORY FILTER
    if (category) {
      query.category = category;
    }


    // FEATURED FILTER
    if (featured) {
      query.featured = featured === "true";
    }


    const skip = (page - 1) * limit;


    const products = await Product.find(query)
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(Number(limit));


    const total = await Product.countDocuments(query);


    res.status(200).json({
      success: true,

      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / limit),
      },

      products,
    });


  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// GET SINGLE PRODUCT

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// UPDATE PRODUCT

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Vehicle updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// DELETE PRODUCT

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: "Vehicle deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// GET DASHBOARD STATS

export const getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();

    const featuredProducts = await Product.countDocuments({
      featured: true,
    });

    const inStock = await Product.countDocuments({
      stock: {
        $gt: 0,
      },
    });

    const outOfStock = await Product.countDocuments({
      stock: 0,
    });


    res.status(200).json({
      success: true,
      stats: {
        totalProducts,
        featuredProducts,
        inStock,
        outOfStock,
      },
    });


  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};