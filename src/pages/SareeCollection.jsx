import { useEffect, useState } from "react";
import { MdShoppingCart } from "react-icons/md";

const SareeCollection = ({ cartItems, setCartItems }) => {
    const [sarees, setSarees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:5000/api/sarees")
            .then((res) => res.json())
            .then((data) => {
                setSarees(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching sarees:", err);
                setLoading(false);
            });
    }, []);

    const addToCart = (item) => {
        const existingIndex = cartItems.findIndex(ci => ci.title === item.title);

        if (existingIndex !== -1) {
            const newCart = [...cartItems];
            newCart[existingIndex].quantity += 1;
            setCartItems(newCart);
        } else {
            setCartItems([...cartItems, {
                id: item._id, // Mongo ID
                title: item.title,
                description: item.description,
                price: item.price,
                src: item.imageUrl,
                quantity: 1
            }]);
        }
        alert("Added to Cart!");
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center bg-[bisque] text-2xl">Loading Collection...</div>;

    return (
        <div className="min-h-screen bg-[bisque] p-8">
            <h1 className="text-4xl font-bold text-center mb-10 text-green-900">Onam Special Collection</h1>
            <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
                Handpicked selections scraped from top sources.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {sarees.map((saree) => (
                    <div key={saree._id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300">
                        <div className="h-64 overflow-hidden relative group">
                            <img
                                src={saree.imageUrl}
                                alt={saree.title}
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = "https://via.placeholder.com/300x400?text=Saree+Image"; }}
                            />
                            <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                                Source: {saree.source}
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-gray-800">{saree.title}</h3>
                                <span className="bg-pink-100 text-pink-800 text-xs font-bold px-2 py-1 rounded-full">New</span>
                            </div>

                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{saree.description}</p>

                            <div className="flex items-center justify-between mt-4">
                                <span className="text-2xl font-bold text-green-700">₹{saree.price}</span>
                                <button
                                    onClick={() => addToCart(saree)}
                                    className="bg-black text-white px-6 py-2 rounded-full font-bold hover:bg-gray-800 flex items-center gap-2"
                                >
                                    Add <MdShoppingCart />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SareeCollection;
