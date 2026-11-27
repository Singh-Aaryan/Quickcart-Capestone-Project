import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import ProductImage from "../components/ProductImage";

function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useContext(CartContext);

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const applyCoupon = () => {
    if (coupon === "SAVE10") {
      setDiscount(total * 0.1);
      toast.success("10% Coupon Applied 🎉");
    } else if (coupon === "SAVE20") {
      setDiscount(total * 0.2);
      toast.success("20% Coupon Applied 🎉");
    } else {
      setDiscount(0);
      toast.error("Invalid Coupon ❌");
    }
  };

  const finalTotal = total - discount;

  return (
    <div style={{ padding: "30px" }}>
      <h1>🛒 My Cart</h1>

      {cart.length === 0 ? (
        <h2>Your Cart is Empty 😔</h2>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.productId}
              style={{
                border: "1px solid #ddd",
                margin: "20px 0",
                padding: "20px",
                borderRadius: "12px",
                display: "flex",
                gap: "20px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "110px",
                  height: "110px",
                  borderRadius: "10px",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <ProductImage product={item} />
              </div>

              <div>
                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <button
                    onClick={() => decreaseQty(item.productId)}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.productId)}
                  >
                    +
                  </button>
                </div>

                <br />

                <button
                  onClick={() => removeItem(item.productId)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Coupon Section */}

          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "12px",
            }}
          >
            <h3>🎁 Apply Coupon</h3>

            <input
              type="text"
              placeholder="Enter Coupon"
              value={coupon}
              onChange={(e) =>
                setCoupon(e.target.value.toUpperCase())
              }
              style={{
                padding: "10px",
                width: "220px",
              }}
            />

            <button
              onClick={applyCoupon}
              style={{
                marginLeft: "10px",
                padding: "10px 18px",
                cursor: "pointer",
              }}
            >
              Apply
            </button>

            <hr style={{ margin: "20px 0" }} />

            <h3>Subtotal : ₹{total}</h3>

            <h3 style={{ color: "green" }}>
              Discount : ₹{discount.toFixed(2)}
            </h3>

            <h2>
              Total : ₹{finalTotal.toFixed(2)}
            </h2>
          </div>

          <Link to="/checkout">
            <button
              className="checkout-btn"
              style={{
                padding: "12px 25px",
                background: "#1ba672",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
                marginTop: "20px",
              }}
            >
              Proceed to Checkout
            </button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;