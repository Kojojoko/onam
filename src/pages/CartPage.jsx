import { useState } from "react";
import { MdDelete, MdShoppingCartCheckout } from "react-icons/md";
// import ArrivalCard from "./ArrivalCard"; // Removed

const CartPage = ({ cartItems, setCartItems }) => {
  // Calculate total
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const updateQuantity = (index, qty) => {
    const newCart = [...cartItems];
    newCart[index].quantity = qty;
    setCartItems(newCart);
  };

  const removeItem = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  return (
    <div className="min-h-screen bg-[bisque] p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6 text-center md:text-left">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
          <p className="text-xl">Your cart is empty!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
          {cartItems.map((item, i) => (
            <div
              key={i}
              className="flex flex-col md:flex-row items-center gap-6 border bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              {/* Image */}
              <div className="w-full md:w-32 h-32 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center">
                <img
                  src={item.src || item.img1}
                  alt={item.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Details */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                <p className="text-gray-500 text-sm mt-1 line-clamp-2">{item.description}</p>
                <div className="text-pink-600 font-bold text-lg mt-2">₹{item.price}</div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-lg overflow-hidden">
                  <button
                    className="px-3 py-1 text-black bg-gray-100 hover:bg-gray-200 font-bold"
                    onClick={() => updateQuantity(i, Math.max(1, item.quantity - 1))}
                  >-</button>
                  <input
                    type="number"
                    value={item.quantity}
                    min={1}
                    readOnly
                    className="w-12 text-black text-center outline-none bg-white p-1"
                  />
                  <button
                    className="px-3 py-1 text-black bg-gray-100 hover:bg-gray-200 font-bold"
                    onClick={() => updateQuantity(i, item.quantity + 1)}
                  >+</button>
                </div>

                <button
                  className="text-red-500 hover:text-red-700 p-2 text-2xl transition-colors"
                  onClick={() => removeItem(i)}
                  title="Remove Item"
                >
                  <MdDelete />
                </button>
              </div>
            </div>
          ))}

          {/* Footer / Checkout */}
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-xl shadow-lg border-t gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Total: <span className="text-green-700">₹{totalPrice}</span></h2>
            <button className="flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition active:scale-95 shadow-md">
              <span>Checkout</span>
              <MdShoppingCartCheckout className="text-xl" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
