const express = require("express");

const {
  addProduct,
  getProducts,
  seedProducts,
} = require("../controllers/productController");

const router = express.Router();

router.post("/", addProduct);

router.get("/", getProducts);

router.post("/seed", seedProducts);

module.exports = router;