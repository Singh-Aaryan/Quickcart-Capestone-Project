import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import ProductImage from "../components/ProductImage";

function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
  } = useContext(WishlistContext);

  return (
    <div style={{ padding: "30px" }}>
      <h1>❤️ Wishlist</h1>

      {wishlist.length === 0 ? (
        <h2>No Favourite Products</h2>
      ) : (
        wishlist.map((item) => (
          <div key={item.id}>
            <div style={{ width: "120px", height: "120px", borderRadius: "10px", overflow: "hidden" }}>
              <ProductImage product={item} />
            </div>

            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button
              onClick={() =>
                removeFromWishlist(item.id)
              }
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;