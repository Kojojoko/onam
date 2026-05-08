


function ArrivalCard({ item, cartItems, setCartItems }) {
  const addToCart = () => {
    const product = {
      src: item.img1,        // normalize
      title: item.title,
      description: item.description,
      price: item.price,
    };
    console.log("cartItems type:", typeof cartItems, cartItems);
    const exists = cartItems.find(ci => ci.title === product.title);

    if (exists) {
      setCartItems(
        cartItems.map(ci =>
          ci.title === product.title
            ? { ...ci, quantity: ci.quantity + 1 }
            : ci
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };
  return (
    <div className="w-[280px] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 bg-white border border-gray-100 group flex flex-col mt-10 arrival-ani">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 flex items-center justify-center">
        <img
          src={item.img1}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-0"
        />
        <img
          src={item.img2}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-900 heading line-clamp-1 mb-1">
          {item.title}
        </h3>
        <p className="text-gray-500 text-xs mb-4 uppercase tracking-wider">
          New Arrival
        </p>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm text-gray-400 line-through">₹{Math.round(item.price * 1.2)}</span>
            <span className="text-xl font-bold text-gray-900">
              ₹{item.price}
            </span>
          </div>

          <button
            className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300 text-sm font-medium"
            onClick={addToCart}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ArrivalCard;
