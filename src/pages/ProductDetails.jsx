import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FaStar, FaPlus, FaMinus, FaHeart, FaArrowLeft } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import ProductImage from "../components/ProductImage";
import "../css/ProductDetails.css";

function ProductDetails() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { id } = useParams();

  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const [product, setProduct] = useState(state?.product || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch product from MongoDB
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        const data = await response.json();

        const foundProduct = data.find(
          (item) => String(item.id) === String(id)
        );

        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setProduct(null);
        }
      } catch (err) {
        console.error("Product Details Error:", err);
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="pd-empty">
        <h2>Loading Product...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pd-empty">
        <h2>{error}</h2>
        <button className="pd-back" onClick={() => navigate("/")}>
          Back Home
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pd-empty">
        <h2>Product not found 😔</h2>
        <button className="pd-back" onClick={() => navigate("/")}>
          Back Home
        </button>
      </div>
    );
  }

  const inCart = cart.find(
    (item) => String(item.id) === String(product.id)
  );

  const discount =
    product.mrp > product.price
      ? Math.round(
          ((product.mrp - product.price) / product.mrp) * 100
        )
      : 0;

  return (
    <div className="pd-page">
      <button className="pd-back" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      <div className="pd-card">
        <div className="pd-image">
          <ProductImage product={product} />
        </div>

        <div className="pd-info">
          <span className="pd-category">{product.category}</span>

          <h1>{product.name}</h1>

          <p className="pd-unit">{product.unit}</p>

          <p className="pd-rating">
            <FaStar /> 4.5 <span>(1,240 ratings)</span>
          </p>

          <div className="pd-price-row">
            <span className="pd-price">₹{product.price}</span>

            {discount > 0 && (
              <>
                <span className="pd-mrp">MRP ₹{product.mrp}</span>
                <span className="pd-discount">{discount}% OFF</span>
              </>
            )}
          </div>

          <p className="pd-tax">Inclusive of all taxes</p>

          <p className="pd-delivery">⚡ Delivery in 10 minutes</p>

          <div className="pd-actions">
            {inCart ? (
              <div className="pd-stepper">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => decreaseQty(product.id)}
                >
                  <FaMinus />
                </button>

                <span>{inCart.quantity}</span>

                <button
                  aria-label="Increase quantity"
                  onClick={() => increaseQty(product.id)}
                >
                  <FaPlus />
                </button>
              </div>
            ) : (
              <button
                className="pd-add"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            )}

            <button
              className="pd-wish"
              aria-label="Add to wishlist"
              onClick={() => addToWishlist(product)}
            >
              <FaHeart />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;