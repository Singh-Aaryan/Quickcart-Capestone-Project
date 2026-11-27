import "../css/Navbar.css";
import {
  FaShoppingCart,
  FaHeart,
  FaBox,
  FaMoon,
  FaSun,
  FaSignInAlt,
  FaSignOutAlt,
  FaSearch,
} from "react-icons/fa";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

function Navbar({ search, setSearch }) {
  const { cart } = useContext(CartContext);

  const { darkMode, toggleTheme } =
    useContext(ThemeContext);

  const isLoggedIn =
    localStorage.getItem("isLoggedIn");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.reload();
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="brand-area">
        <Link to="/" className="brand">
          <span className="brand-icon">
            🛒
          </span>

          <span>
            Instamart
          </span>
        </Link>

        {isLoggedIn && user?.name && (
          <p className="welcome-text">
            Hi, {user.name} 👋
          </p>
        )}
      </div>

      {/* Search */}
      <div className="search-wrapper">
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search for groceries, fruits, snacks..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      {/* Navigation */}
      <div className="nav-actions">

        <Link to="/wishlist">
          <button className="nav-btn">
            <FaHeart />
            <span>Wishlist</span>
          </button>
        </Link>

        <Link to="/orders">
          <button className="nav-btn">
            <FaBox />
            <span>Orders</span>
          </button>
        </Link>

        <Link to="/cart">
          <button className="nav-btn cart-button">
            <FaShoppingCart />

            <span>
              Cart
            </span>

            <span className="cart-count">
              {cart.length}
            </span>
          </button>
        </Link>

        {/* Theme */}
        <button
          className="nav-btn theme-btn"
          onClick={toggleTheme}
          title={
            darkMode
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
        >
          {darkMode ? (
            <>
              <FaSun />
              <span>Light</span>
            </>
          ) : (
            <>
              <FaMoon />
              <span>Dark</span>
            </>
          )}
        </button>

        {/* Login / Logout */}
        {isLoggedIn ? (
          <button
            className="nav-btn logout-btn"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        ) : (
          <Link to="/login">
            <button className="nav-btn login-btn">
              <FaSignInAlt />
              <span>Login</span>
            </button>
          </Link>
        )}

      </div>
    </nav>
  );
}

export default Navbar;