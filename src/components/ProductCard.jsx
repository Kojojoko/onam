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
    <div className="relative bg-white rounded-2xl w-96 overflow-hidden shadow-2xl pointer-events-auto z-60 border border-gray-100">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-black z-10 transition-colors"
      >
        ×
      </button>

      {/* Image Container */}
      <div className="bg-gray-50 p-6 flex items-center justify-center">
        <img
          src={product.src}
          alt={product.title}
          className="h-80 object-contain drop-shadow-2xl"
        />
      </div>

      {/* Text */}
      <div className="p-8">
        <h2 className="text-2xl text-gray-900 font-bold heading mb-2">
          {product.title}
        </h2>
        <p className="text-gray-500 text-xs mb-4 uppercase tracking-widest font-medium">
          Premium Quality Saree
        </p>
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-sm text-gray-400 line-through">₹{Math.round(product.price * 1.2)}</span>
            <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
          </div>

          {/* Cart button */}
          <button
            onClick={addToCart}
            className="bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition-all duration-300 flex items-center gap-2 font-semibold shadow-lg shadow-black/10"
          >
            <MdShoppingCart className="text-xl" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
