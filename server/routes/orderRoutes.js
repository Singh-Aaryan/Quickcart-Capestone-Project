const express = require("express");

const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getSingleOrder,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");

// All routes require login
router.post("/", authMiddleware, placeOrder);

router.get("/", authMiddleware, getMyOrders);

router.get("/:id", authMiddleware, getSingleOrder);

module.exports = router;