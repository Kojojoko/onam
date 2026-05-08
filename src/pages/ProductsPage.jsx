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
            <h1 className="text-5xl font-bold text-center mb-16 text-gray-900 heading tracking-tight">
                Specials
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 max-w-7xl mx-auto">
                {products.map((product) => (
                    <div
                        key={product._id}
                        className="group relative bg-transparent flex flex-col"
                    >
                        {/* Image Container with premium shadow */}
                        <div className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-xl shadow-orange-900/10 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-orange-900/20 bg-white">
                            <img
                                src={product.imageUrl}
                                alt={product.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/400x533?text=Product+Image";
                                }}
                            />
                            {/* Hover Buttons Overlay */}
                            <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out flex gap-2">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="flex-1 bg-white text-black py-3 rounded font-medium shadow-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                                >
                                    <MdShoppingCart /> Add
                                </button>
                            </div>
                        </div>

                        {/* Minimal Info */}
                        <div className="mt-4 text-center">
                            <h3 className="text-lg font-medium text-gray-900 heading line-clamp-1 mb-1">
                                {product.title}
                            </h3>
                            <p className="text-gray-500 text-xs uppercase tracking-widest mb-2 font-medium">
                                Traditional
                            </p>
                            <span className="text-xl font-semibold text-gray-900 font-sans">
                                ₹{product.price}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductsPage;
