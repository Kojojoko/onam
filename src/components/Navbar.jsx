import { useState } from "react";
import { MdShoppingCart, MdSearch, MdMenu, MdClose } from "react-icons/md";
import { FaCircleUser } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { AiFillProduct } from "react-icons/ai";

function Navbar({ cartItems }) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="w-full h-20 flex items-center justify-between md:justify-evenly px-6 md:px-12 bg-[bisque] sticky top-0 z-50 shadow">

      {/* Logo */}
      <h1 onClick={() => navigate("/")} className="text-4xl md:text-6xl text-green-800 md:ml-200 tracking-wide select-none cursor-pointer font-bold font-serif">
        Chechi
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 text-gray-700 text-3xl cursor-pointer">
        <MdSearch onClick={() => navigate("/search")} title="Search Collection" className="hover:text-pink-600 transition" />
        <AiFillProduct onClick={() => navigate("/products")} title="Products" className="hover:text-pink-600 transition" />

        <div className="relative" onClick={() => navigate("/cart")} title="Cart">
          <MdShoppingCart className="hover:text-blue-600 transition-colors duration-200" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartItems.length}
            </span>
          )}
        </div>

        <div onClick={() => navigate("/login")} title="Login/Register">
          <FaCircleUser className="hover:text-green-700 transition" />
        </div>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center gap-4 text-3xl text-gray-800">
        <div className="relative" onClick={() => navigate("/cart")}>
          <MdShoppingCart />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full text-[10px]">
              {cartItems.length}
            </span>
          )}
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-[bisque] shadow-xl flex flex-col items-center gap-6 py-8 md:hidden transition-all duration-300 z-40">
          <div onClick={() => { navigate("/search"); setIsMenuOpen(false); }} className="flex items-center gap-2 text-xl font-bold text-gray-800 w-full justify-center py-2 hover:bg-white/50">
            <MdSearch /> Search
          </div>
          <div onClick={() => { navigate("/products"); setIsMenuOpen(false); }} className="flex items-center gap-2 text-xl font-bold text-gray-800 w-full justify-center py-2 hover:bg-white/50">
            <AiFillProduct /> Products
          </div>
          <div onClick={() => { navigate("/login"); setIsMenuOpen(false); }} className="flex items-center gap-2 text-xl font-bold text-gray-800 w-full justify-center py-2 hover:bg-white/50">
            <FaCircleUser /> Login / Account
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
