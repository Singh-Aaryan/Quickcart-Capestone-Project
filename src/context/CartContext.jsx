import {
  createContext,
  useState,
  useEffect,
} from "react";
import { toast } from "react-toastify";

export const CartContext = createContext();

const API_URL = "http://localhost:5000/api/cart";

function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart
      ? JSON.parse(savedCart)
      : [];
  });

  // Save cart locally as backup
  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);


  // ================= GET CART FROM DATABASE =================

  const fetchCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setCart(data.items || []);
      }
    } catch (error) {
      console.log("Fetch Cart Error:", error);
    }
  };


  // Fetch user's cart when app loads
  useEffect(() => {
    fetchCart();
  }, []);


  // ================= ADD TO CART =================

  const addToCart = async (product) => {
    const token = localStorage.getItem("token");

    // If user is not logged in
    if (!token) {
      toast.error("Please login to add items to cart");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            id: product.id,
            name: product.name,
            price: product.price,
            mrp: product.mrp,
            image: product.image,
            emoji: product.emoji,
            unit: product.unit,
            category: product.category,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // Update React cart from database response
        setCart(data.cart.items);

        toast.success(
          `${product.name} added to cart`
        );
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log("Add Cart Error:", error);
      toast.error("Unable to add item to cart");
    }
  };


  // ================= INCREASE QUANTITY =================

  const increaseQty = async (id) => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/increase/${id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCart(data.cart.items);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(
        "Increase Quantity Error:",
        error
      );
    }
  };


  // ================= DECREASE QUANTITY =================

  const decreaseQty = async (id) => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/decrease/${id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCart(data.cart.items);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(
        "Decrease Quantity Error:",
        error
      );
    }
  };


  // ================= REMOVE ITEM =================

  const removeItem = async (id) => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCart(data.cart.items);

        toast.info(
          "Item removed from cart"
        );
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(
        "Remove Cart Error:",
        error
      );
    }
  };


  // ================= CLEAR CART =================

  const clearCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCart([]);
      return;
    }

    try {
      const response = await fetch(
        API_URL,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCart([]);

        toast.info(
          "Cart cleared"
        );
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(
        "Clear Cart Error:",
        error
      );
    }
  };


  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;