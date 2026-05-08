import ImageSlider from "./components/ImageSilder";
import Navbar from "./components/Navbar";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { useEffect, useState } from "react";

import HomePage from "./pages/HomePage";
import AOS from "aos";
import "aos/dist/aos.css";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProductsPage from "./pages/ProductsPage";
import SearchPage from "./pages/SearchPage";
import SareeCollection from "./pages/SareeCollection";

import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [selected, setSelected] = useState(null);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("cart"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    // Prevent browser from restoring scroll position on refresh
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    window.scrollTo(0, 0);

    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: false,
    });
  }, []);

  return (
    <Router>
      <Navbar cartItems={cartItems} /> {/* pass cart items for badge */}
      <Routes>
        {/* Home page with sliders, arrivals, banners etc */}
        <Route
          path="/"
          element={
            <HomePage
              selected={selected}
              setSelected={setSelected}
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        {/* Cart page */}
        <Route
          path="/cart"
          element={<CartPage cartItems={cartItems} setCartItems={setCartItems} />}
        />

        {/* Auth Pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Products Page */}
        <Route
          path="/products"
          element={<ProductsPage cartItems={cartItems} setCartItems={setCartItems} />}
        />

        {/* Search Page */}
        <Route
          path="/search"
          element={<SearchPage cartItems={cartItems} setCartItems={setCartItems} />}
        />

        {/* Admin Dashboard */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

      </Routes>
    </Router>
  );
}

export default App;
