import { useEffect, useState } from "react";
import { MdShoppingCart } from "react-icons/md";

const ProductsPage = ({ cartItems, setCartItems }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:5000/api/sarees")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => console.error("Error fetching products:", err));
    }, []);

    const addToCart = (product) => {
        const productData = {
            id: product._id, // Mongo ID
            title: product.title,
            price: product.price,
            description: product.description,
            src: product.imageUrl,
            quantity: 1
        };

        const existingItemIndex = cartItems.findIndex(item => item.title === productData.title);

        if (existingItemIndex !== -1) {
            const newCart = [...cartItems];
            newCart[existingItemIndex].quantity += 1;
            setCartItems(newCart);
        } else {
            setCartItems([...cartItems, productData]);
        }
        alert("Added to Cart!");
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center bg-[bisque] text-2xl font-bold">Loading Collection...</div>;

    return (
        <div className="min-h-screen bg-[bisque] p-8">
            <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">Onam Special Collection</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                {products.map((product) => (
                    <div key={product._id} className="bg-white rounded-xl shadow-lg p-4 flex flex-col hover:shadow-2xl transition-all duration-300">
                        <div className="h-48 flex items-center justify-center mb-4 overflow-hidden relative">
                            <img
                                src={product.imageUrl}
                                alt={product.title}
                                className="w-full h-full object-contain hover:scale-105 transition-transform duration-300 rounded"
                                onError={(e) => e.target.style.display = 'none'} // Hide broken images or we can set a fallback
                            />
                        </div>

                        <div className="flex-1 flex flex-col">
                            <h3 className="font-bold text-gray-800 line-clamp-1 mb-2" title={product.title}>{product.title}</h3>
                            <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-1">{product.description}</p>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-xl font-bold text-pink-600">₹{product.price}</span>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="bg-black text-white p-3 rounded-full hover:bg-gray-800 transition"
                                    title="Add to Cart"
                                >
                                    <MdShoppingCart className="text-xl" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductsPage;
