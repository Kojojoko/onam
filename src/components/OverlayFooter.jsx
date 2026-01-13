import React from "react";

const OverlayFooter = () => {
  return (
    <div className="absolute top-0 bottom-0 left-0 w-full z-20 pointer-events-none">
      <div className="max-w-7xl mx-auto px-6 py-4 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm pointer-events-auto">
        {/* About */}
        <div>
          <h3 className="font-bold text-green-800 text-3xl mb-4">Chechi Sarees</h3>
          <p className="text-gray-700 leading-relaxed text-lg">Premium traditional sarees for all festivals and occasions.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-3 text-xl text-green-800">Quick Links</h4>
          <ul className="space-y-2 text-lg text-gray-700 cursor-pointer">
            <li className="hover:text-pink-600 transition">Home</li>
            <li className="hover:text-pink-600 transition">New Arrivals</li>
            <li className="hover:text-pink-600 transition">Cart</li>
            <li className="hover:text-pink-600 transition">Contact</li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="font-semibold mb-3 text-xl text-green-800">Customer Service</h4>
          <ul className="space-y-2 text-lg text-gray-700 cursor-pointer">
            <li className="hover:text-pink-600 transition">Shipping & Delivery</li>
            <li className="hover:text-pink-600 transition">Returns & Exchanges</li>
            <li className="hover:text-pink-600 transition">FAQ</li>
            <li className="hover:text-pink-600 transition">Support</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="font-semibold mb-3 text-xl text-green-800">Follow Us</h4>
          <div className="flex flex-col space-y-2 text-lg text-gray-700 cursor-pointer">
            <span className="hover:text-pink-600 transition">Facebook</span>
            <span className="hover:text-pink-600 transition">Instagram</span>
            <span className="hover:text-pink-600 transition">Pinterest</span>
            <span className="hover:text-pink-600 transition">YouTube</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverlayFooter;
