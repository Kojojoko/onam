import { useState, useEffect } from "react";
import { MdShoppingCart, MdSearch } from "react-icons/md";
import arrivals from "../data/arrivalsData";

const SearchPage = ({ cartItems, setCartItems }) => {
    const [query, setQuery] = useState("");
    const [allProducts, setAllProducts] = useState([]); // Combined list
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch API products and combine with local arrivals
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/sarees");
                const apiData = await res.json();

                // Normalize API data
                const normalizedApi = apiData.map(p => ({
                    id: p._id,
                    title: p.title,
                    description: p.description,
                    price: p.price,
                    src: p.imageUrl,
                    isApi: true
                }));

                // Normalize Local data
                const normalizedLocal = arrivals.map((p, i) => ({
                    id: `local-${i}`,
                    title: p.title,
                    description: p.description,
                    price: p.price,
                    src: p.img1,
                    isApi: false
                }));

                const combined = [...normalizedLocal, ...normalizedApi];
                setAllProducts(combined);
                setResults(combined);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching products", err);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Filter on query change
    useEffect(() => {
        if (!query) {
            setResults(allProducts);
        } else {
            const lowerQ = query.toLowerCase();
            const filtered = allProducts.filter(p =>
                p.title.toLowerCase().includes(lowerQ) ||
                (p.description && p.description && p.description.toLowerCase().includes(lowerQ))
            );
            setResults(filtered);
        }
    }, [query, allProducts]);

    const addToCart = (product) => {
        const existingIndex = cartItems.findIndex(ci => ci.title === product.title);

        if (existingIndex !== -1) {
            const newCart = [...cartItems];
            newCart[existingIndex].quantity += 1;
            setCartItems(newCart);
        } else {
            setCartItems([...cartItems, {
                ...product,
                quantity: 1
            }]);
        }
        alert("Added to cart!");
    };

    return (
        <div className="min-h-screen bg-[bisque] p-8">
            <div className="max-w-4xl mx-auto mb-10">
                <div className="relative flex items-center bg-white rounded-full shadow-lg overflow-hidden px-4 py-2 border border-gray-200">
                    <MdSearch className="text-3xl text-gray-400 mr-2" />
                    <input
                        type="text"
                        placeholder="Search for sarees..."
                        className="w-full outline-none text-lg p-2"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        autoFocus
                    />
                </div>
            </div>

            {loading ? (
                <div className="text-center text-xl">Loading Collections...</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {results.length > 0 ? results.map((item, i) => (
                        <div key={item.id || i} className="bg-white rounded-xl shadow p-4 hover:shadow-xl transition flex flex-col">
                            <div className="h-48 flex items-center justify-center mb-4 bg-gray-50 rounded-lg overflow-hidden">
                                <img
                                    src={item.src}
                                    className="h-full w-full object-cover"
                                    alt={item.title}
                                    onError={(e) => e.target.style.display = 'none'}
                                />
                            </div>
                            <h3 className="font-bold text-gray-800 line-clamp-1 mb-1">{item.title}</h3>
                            <p className="text-gray-500 text-sm line-clamp-2 mb-3 flex-1">{item.description}</p>
                            <div className="flex justify-between items-center mt-auto">
                                <span className="text-pink-600 font-bold">₹{item.price}</span>
                                <button
                                    onClick={() => addToCart(item)}
                                    className="bg-black text-white p-2 rounded-full hover:bg-gray-800"
                                >
                                    <MdShoppingCart />
                                </button>
                            </div>
                        </div>
                    )) : (
                        <div className="col-span-full text-center text-gray-500 text-xl mt-10">
                            No products found matching "{query}"
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchPage;
