import { ToastContainer } from "react-toastify";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Orders from "./pages/Orders";
import ProductDetails from "./pages/ProductDetails";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter basename="/Instamart-App-capstone-project-">
      <>
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>

            <Route
              path="/checkout"
              element={<Checkout />}
            />

            <Route
              path="/success"
              element={<OrderSuccess />}
            />

            <Route
              path="/orders"
              element={<Orders />}
            />

          </Route>

        </Routes>

        <ToastContainer
          position="top-right"
          autoClose={2000}
        />

      </>
    </BrowserRouter>
  );
}

export default App;