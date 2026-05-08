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

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [address, setAddress] = useState({
    fullName: '',
    street: '',
    city: '',
    zip: '',
    phone: ''
  });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          items: cartItems,
          total: totalPrice,
          address
        })
      });

      if (res.ok) {
        alert('Order Placed Successfully!');
        setCartItems([]);
        setIsCheckoutOpen(false);
      } else {
        alert('Failed to place order');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong');
    }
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
            <button
              onClick={() => setIsCheckoutOpen(true)}
              className="flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition active:scale-95 shadow-md"
            >
              <span>Checkout</span>
              <MdShoppingCartCheckout className="text-xl" />
            </button>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl p-8 animate-in fade-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Shipping Details</h2>
              <button onClick={() => setIsCheckoutOpen(false)} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
            </div>
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Full Name</label>
                <input required type="text" className="input input-bordered w-full" value={address.fullName} onChange={e => setAddress({ ...address, fullName: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Address</label>
                <textarea required className="textarea textarea-bordered w-full h-20" value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })}></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">City</label>
                  <input required type="text" className="input input-bordered w-full" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">ZIP Code</label>
                  <input required type="text" className="input input-bordered w-full" value={address.zip} onChange={e => setAddress({ ...address, zip: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Phone Number</label>
                <input required type="tel" className="input input-bordered w-full" value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} />
              </div>

              <div className="pt-4">
                <button type="submit" className="btn btn-black w-full text-lg">Confirm Order (₹{totalPrice})</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
