import { MdShoppingCart } from "react-icons/md";
import { MdSearch } from "react-icons/md";
import { FaCircleUser } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { AiFillProduct } from "react-icons/ai";

function Navbar({ cartItems }) {
  const navigate = useNavigate();
  return (
    <nav className="w-full h-20 flex items-center justify-evenly px-12 bg-[bisque] sticky top-0 z-50 shadow">

      {/* Logo */}
      <h1 onClick={() => navigate("/")} className="text-6xl  text-green-800 ml-200 tracking-wide select-none ">
        Chechi
      </h1>

      {/* Push icons to the right */}
      <div className="ml-auto flex items-center space-x-8 gap-6 text-gray-700 text-3xl cursor-pointer">
        <MdSearch onClick={() => navigate("/search")} title="Search Collection" className="hover:text-pink-600 transition" />

        {/* Products Link */}
        <AiFillProduct
          onClick={() => navigate("/products")}
          title="Products"
          className="hover:text-pink-600 transition"
        />

        {/* Cart Link */}
        <div className="relative" onClick={() => navigate("/cart")} title="Cart">
          <MdShoppingCart className="hover:text-blue-600 transition-colors duration-200" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartItems.length}
            </span>
          )}
        </div>



        {/* User / Login Link */}
        <div onClick={() => navigate("/login")} title="Login/Register">
          <FaCircleUser className="hover:text-green-700 transition" />
        </div>
      </div>

    </nav>
  );
}



export default Navbar;
