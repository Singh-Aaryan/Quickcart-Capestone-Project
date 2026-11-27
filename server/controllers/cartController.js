const Cart = require("../models/Cart");

// ================= ADD TO CART =================

const addToCart = async (req, res) => {
  try {
    const { id, name, price, mrp, image, emoji, unit, category } = req.body;

    if (id === undefined || !name || price === undefined) {
      return res.status(400).json({
        message: "Product details are required",
      });
    }

    let cart = await Cart.findOne({
      userId: req.user.id,
    });

    const productData = {
      productId: String(id),
      name,
      price,
      mrp: mrp || 0,
      image: image || "",
      emoji: emoji || "🛒",
      unit: unit || "",
      category: category || "",
    };

    if (!cart) {
      cart = await Cart.create({
        userId: req.user.id,
        items: [
          {
            ...productData,
            quantity: 1,
          },
        ],
      });

      return res.status(201).json({
        message: "Product added to cart",
        cart,
      });
    }

    const existingItem = cart.items.find(
      (item) => item.productId === String(id)
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({
        ...productData,
        quantity: 1,
      });
    }

    await cart.save();

    res.status(200).json({
      message: "Product added to cart",
      cart,
    });
  } catch (error) {
    console.log("Add Cart Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= GET CART =================

const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      userId: req.user.id,
    });

    if (!cart) {
      return res.status(200).json({
        items: [],
      });
    }

    res.status(200).json(cart);
  } catch (error) {
    console.log("Get Cart Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= INCREASE QUANTITY =================

const increaseQuantity = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({
      userId: req.user.id,
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.productId === String(productId)
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart",
      });
    }

    item.quantity += 1;

    await cart.save();

    res.status(200).json({
      message: "Quantity increased",
      cart,
    });
  } catch (error) {
    console.log("Increase Quantity Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= DECREASE QUANTITY =================

const decreaseQuantity = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({
      userId: req.user.id,
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.productId === String(productId)
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart",
      });
    }

    item.quantity -= 1;

    if (item.quantity <= 0) {
      cart.items = cart.items.filter(
        (item) => item.productId !== String(productId)
      );
    }

    await cart.save();

    res.status(200).json({
      message: "Quantity decreased",
      cart,
    });
  } catch (error) {
    console.log("Decrease Quantity Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= REMOVE ITEM =================

const removeItem = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({
      userId: req.user.id,
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.productId !== String(productId)
    );

    await cart.save();

    res.status(200).json({
      message: "Product removed from cart",
      cart,
    });
  } catch (error) {
    console.log("Remove Cart Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


// ================= CLEAR CART =================

const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      userId: req.user.id,
    });

    if (!cart) {
      return res.status(200).json({
        message: "Cart already empty",
      });
    }

    cart.items = [];

    await cart.save();

    res.status(200).json({
      message: "Cart cleared",
      cart,
    });
  } catch (error) {
    console.log("Clear Cart Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


module.exports = {
  addToCart,
  getCart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
};