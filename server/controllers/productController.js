const Product = require("../models/Product");

// ====================
// Add Product
// ====================

const addProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json({
      message: "Product Added Successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ====================
// Get All Products
// ====================

const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ id: 1 });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ====================
// Seed / Update Products
// ====================

const seedProducts = async (req, res) => {
  try {
    const products = req.body;

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        message: "Please provide a valid products array",
      });
    }

    const operations = products.map((product) => ({
      updateOne: {
        filter: { id: product.id },
        update: { $set: product },
        upsert: true,
      },
    }));

    const result = await Product.bulkWrite(operations);

    res.status(200).json({
      message: "Products synced successfully",
      inserted: result.upsertedCount,
      modified: result.modifiedCount,
      total: products.length,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Export

module.exports = {
  addProduct,
  getProducts,
  seedProducts,
};