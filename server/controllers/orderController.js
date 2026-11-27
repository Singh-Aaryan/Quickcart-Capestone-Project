const Order = require("../models/Order");
const Cart = require("../models/Cart");

// ================= PLACE ORDER =================

const placeOrder = async (req, res) => {
  try {
    const { deliveryAddress, paymentMethod } = req.body;

    if (!deliveryAddress || !deliveryAddress.trim()) {
      return res.status(400).json({
        message: "Delivery address is required",
      });
    }

    // Find logged-in user's cart
    const cart = await Cart.findOne({
      userId: req.user.id,
    });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty",
      });
    }

    // Calculate total amount
    const totalAmount = cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    // Create new order
    const order = await Order.create({
      userId: req.user.id,
      items: cart.items.map((item) => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
      })),
      totalAmount,
      deliveryAddress: deliveryAddress.trim(),
      paymentMethod: paymentMethod || "COD",
    });

    // Clear cart after successful order
    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });

  } catch (error) {
    console.log("Place Order Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= GET MY ORDERS =================

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: orders.length,
      orders,
    });

  } catch (error) {
    console.log("Get Orders Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= GET SINGLE ORDER =================

const getSingleOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      order,
    });

  } catch (error) {
    console.log("Get Single Order Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


module.exports = {
  placeOrder,
  getMyOrders,
  getSingleOrder,
};