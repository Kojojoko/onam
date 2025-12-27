import { MdShoppingCart } from "react-icons/md";
import { MdSearch } from "react-icons/md";

function Navbar() {
    return (
      <nav className="w-full h-20 flex items-center justify-start  gap-300 px-8 bg-[bisque] sticky top-0 z-50">
      {/* Logo / Title */}
      <h1 className="text-6xl  ml-20 font-doto font-thin text-green-800 tracking-wide select-none">
        xzk;
      </h1>

      {/* Icons */}
      <div className="flex items-center space-x-6 text-gray-700 text-2xl cursor-pointer">
        <MdSearch className="hover:text-blue-600 transition-colors duration-200" />
        <MdShoppingCart className="hover:text-blue-600 transition-colors duration-200" />
      </div>
    </nav>
    );
  }
  
  export default Navbar;
  