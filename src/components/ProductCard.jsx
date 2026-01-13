import { MdShoppingCart } from "react-icons/md";

function ProductCard({ product, onClose, cartItems, setCartItems }) {
  const addToCart = () => {
    const exists = cartItems.find((ci) => ci.title === product.title);

    if (exists) {
      // Increase quantity
      setCartItems(
        cartItems.map((ci) =>
          ci.title === product.title ? { ...ci, quantity: ci.quantity + 1 } : ci
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    onClose(); 
  };

  return (
    <div className="relative bg-white rounded-2xl w-80 p-6 shadow-2xl pointer-events-auto z-60">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-3 right-4 text-2xl font-bold text-black"
      >
        ×
      </button>

      {/* Image */}
      <img
        src={product.src}
        alt={product.title}
        className="h-100 mx-auto object-contain drop-shadow-xl"
      />

      {/* Text */}
      <h2 className="text-xl text-green-700 font-bold mt-4 text-center">
        {product.title}
      </h2>
      <p className="text-gray-600 text-sm mt-2 text-center">
        {product.description}
      </p>
      <p className="text-purple-700 text-lg font-semibold mt-3 text-center">
        ₹{product.price}
      </p>

      {/* Cart button */}
      <button
        onClick={addToCart}
        className="mt-4 text-[40px] bg-black text-white py-2 w-full flex justify-center border"
      >
        <MdShoppingCart />
      </button>
    </div>
  );
}

export default ProductCard;
