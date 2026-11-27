import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();

  const { cart, clearCart } = useContext(CartContext);

  const [payment, setPayment] = useState("Cash on Delivery");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first to continue.");
      navigate("/login");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    if (!cart || cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/cart");
      return;
    }

    const deliveryAddress = `${formData.name}, ${formData.phone}, ${formData.address}, ${formData.city}`;

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            deliveryAddress,
            paymentMethod: payment,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order failed");
      }

      // Clear frontend cart
      await clearCart();

      // Save latest order details for success page
      localStorage.setItem(
        "latestOrder",
        JSON.stringify(data.order)
      );

      navigate("/success");

    } catch (error) {
      console.error("Order Error:", error);
      alert(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Checkout 🛒</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <h3>Payment Method</h3>

        <label>
          <input
            type="radio"
            value="Cash on Delivery"
            checked={payment === "Cash on Delivery"}
            onChange={(e) => setPayment(e.target.value)}
          />
          Cash on Delivery
        </label>

        <br />

        <label>
          <input
            type="radio"
            value="UPI"
            checked={payment === "UPI"}
            onChange={(e) => setPayment(e.target.value)}
          />
          UPI
        </label>

        <br />

        <label>
          <input
            type="radio"
            value="Card"
            checked={payment === "Card"}
            onChange={(e) => setPayment(e.target.value)}
          />
          Card
        </label>

        <br />
        <br />

        <button type="submit" disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </div>
  );
}

export default Checkout;