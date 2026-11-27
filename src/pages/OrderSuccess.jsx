import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "80px 20px",
      }}
    >
      <h1>🎉 Order Placed Successfully!</h1>

      <p>
        Your order will be delivered in
        10-15 minutes 🚀
      </p>

      <Link to="/">
        <button
          style={{
            padding: "12px 25px",
            background: "#1ba672",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            marginTop: "20px",
          }}
        >
          Continue Shopping
        </button>
      </Link>
    </div>
  );
}

export default OrderSuccess;