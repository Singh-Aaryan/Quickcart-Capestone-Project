import "../css/ProductCard.css";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { FaHeart, FaPlus, FaMinus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import ProductImage from "./ProductImage";

function ProductCard({ product }) {
  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);
  const navigate = useNavigate();

  const inCart = cart.find((item) => item.id === product.id);
  const discount =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  const openProduct = () =>
    navigate(`/product/${product.id}`, { state: { product } });

  return (
    <div className="card">
      {discount > 0 && <span className="discount-badge">{discount}% OFF</span>}

      <button
        className="wish-btn"
        aria-label="Add to wishlist"
        onClick={() => addToWishlist(product)}
      >
        <FaHeart />
      </button>

      <div className="product-image-wrapper" onClick={openProduct}>
        <ProductImage product={product} />
      </div>

      <div className="product-info">
        <span className="delivery-chip">⚡ 10 MINS</span>

        <h3 className="product-name" onClick={openProduct}>
          {product.name}
        </h3>

        <p className="product-unit">{product.unit}</p>

        <div className="product-bottom">
          <div className="product-price">
            <span className="price">₹{product.price}</span>
            {discount > 0 && <span className="mrp">₹{product.mrp}</span>}
          </div>

          {inCart ? (
            <div className="qty-stepper">
              <button aria-label="Decrease quantity" onClick={() => decreaseQty(product.id)}>
                <FaMinus />
              </button>
              <span>{inCart.quantity}</span>
              <button aria-label="Increase quantity" onClick={() => increaseQty(product.id)}>
                <FaPlus />
              </button>
            </div>
          ) : (
            <button
              className="add-btn"
              aria-label="Add to cart"
              onClick={() => addToCart(product)}
            >
              ADD
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
