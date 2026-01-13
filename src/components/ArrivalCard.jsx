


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
    <div className="w-[250px] rounded-2xl shadow-lg p-1 mt-10 overflow-hidden group hover:shadow-2xl transition-shadow duration-300 bg-white arrival-ani">

      {/* Image */}
      <div className="relative h-[340px] flex items-center justify-center overflow-hidden">
        <img
          src={item.img1}
          className="absolute h-full scale-110 object-contain transition-opacity duration-300 group-hover:opacity-0"
        />
        <img
          src={item.img2}
          className="absolute h-full scale-110 object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>

      {/* Content */}
      <div className="p-6 bg-[bisque] text-center ">
        <h3 className="text-xl font-semibold text-gray-900 truncate">
          {item.title}
        </h3>

        <p className="text-base text-gray-500 mt-2 line-clamp-2">
          {item.description}
        </p>

        <div className="flex items-center justify-center gap-4 mt-5">
          <span className="text-pink-600 font-bold text-xl">
            ₹{item.price}
          </span>

          <button className="bg-blue-300 text-black px-8 py-2 text-sm font-bold rounded hover:bg-purple-700 hover:text-white transition" onClick={addToCart}>
            Add
          </button>
        </div>
      </div>
    </div>

  );
}

export default ArrivalCard;
