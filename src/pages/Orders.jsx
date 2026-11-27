import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/orders",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch orders");
        }

        setOrders(data.orders || []);

      } catch (error) {
        console.error("Orders Error:", error);
        setError(error.message);

      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  if (loading) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Loading Your Orders...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Unable to load orders</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>📦 My Orders</h1>

      {orders.length === 0 ? (
        <h2>No Orders Yet 😔</h2>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "20px",
              marginTop: "20px",
            }}
          >
            <h3>
              Order ID: {order._id}
            </h3>

            <p>
              Payment Method: {order.paymentMethod}
            </p>

            <p>
              Payment Status: {order.paymentStatus}
            </p>

            <p>
              Order Status: {order.orderStatus}
            </p>

            <p>
              Date: {new Date(order.createdAt).toLocaleString()}
            </p>

            <p>
              Delivery Address: {order.deliveryAddress}
            </p>

            <h4>Items:</h4>

            {order.items.map((item) => (
              <p key={item.productId}>
                {item.name} × {item.quantity}
                {" — ₹"}
                {item.price * item.quantity}
              </p>
            ))}

            <h3>
              Total Amount: ₹{order.totalAmount}
            </h3>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;