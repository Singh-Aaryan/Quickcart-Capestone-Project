const express = require("express");

const router = express.Router();

const {
  addToCart,
  getCart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
} = require("../controllers/cartController");

const authMiddleware = require("../middleware/authMiddleware");

// Get user's cart
router.get("/", authMiddleware, getCart);

// Add product
router.post("/add", authMiddleware, addToCart);

// Increase quantity
router.put("/increase/:productId", authMiddleware, increaseQuantity);

// Decrease quantity
router.put("/decrease/:productId", authMiddleware, decreaseQuantity);

// Remove product
router.delete("/:productId", authMiddleware, removeItem);

// Clear cart
router.delete("/", authMiddleware, clearCart);

module.exports = router;