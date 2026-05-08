import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    MdDashboard,
    MdShoppingBag,
    MdPeople,
    MdShoppingCart,
    MdLogout,
    MdAdd,
    MdDelete,
    MdSettings,
    MdSearch
} from "react-icons/md";

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Headers with token
    const getHeaders = () => ({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    });

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        setLoading(true);
        try {
            const [prodRes, orderRes, userRes] = await Promise.all([
                fetch('http://localhost:5000/api/sarees', { headers: getHeaders() }),
                fetch('http://localhost:5000/api/admin/orders', { headers: getHeaders() }),
                fetch('http://localhost:5000/api/users', { headers: getHeaders() })
            ]);

            const [prodData, orderData, userData] = await Promise.all([
                prodRes.json(),
                orderRes.json(),
                userRes.json()
            ]);

            setProducts(prodData);
            setOrders(orderData);
            setUsers(userData);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteProduct = async (id) => {
        if (!window.confirm("Delete this product?")) return;
        try {
            await fetch(`http://localhost:5000/api/products/${id}`, {
                method: 'DELETE',
                headers: getHeaders()
            });
            setProducts(products.filter(p => p._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            const res = await fetch(`http://localhost:5000/api/admin/orders/${id}/status`, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify({ status })
            });
            const updatedOrder = await res.json();
            setOrders(orders.map(o => o._id === id ? updatedOrder : o));
        } catch (err) {
            console.error(err);
        }
    };

    const handleBlockUser = async (id, currentStatus) => {
        try {
            await fetch(`http://localhost:5000/api/users/${id}/block`, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify({ isBlocked: !currentStatus })
            });
            setUsers(users.map(u => u._id === id ? { ...u, isBlocked: !currentStatus } : u));
        } catch (err) {
            console.error(err);
        }
    };

    const stats = [
        { label: 'Total Sales', value: `₹${orders.reduce((acc, o) => acc + o.total, 0)}`, icon: <MdShoppingCart className="text-blue-500" />, color: 'bg-blue-50' },
        { label: 'Total Orders', value: orders.length, icon: <MdShoppingBag className="text-purple-500" />, color: 'bg-purple-50' },
        { label: 'Total Products', value: products.length, icon: <MdDashboard className="text-orange-500" />, color: 'bg-orange-50' },
        { label: 'Total Users', value: users.length, icon: <MdPeople className="text-green-500" />, color: 'bg-green-50' },
    ];

    const menuItems = [
        { id: 'dashboard', label: 'Overview', icon: <MdDashboard size={20} /> },
        { id: 'products', label: 'Products', icon: <MdShoppingBag size={20} /> },
        { id: 'orders', label: 'Orders', icon: <MdShoppingCart size={20} /> },
        { id: 'users', label: 'Users', icon: <MdPeople size={20} /> },
    ];

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newProduct, setNewProduct] = useState({
        title: '',
        price: '',
        description: '',
        imageUrl: '',
        stock: 10
    });

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify(newProduct)
            });
            if (res.ok) {
                const added = await res.json();
                setProducts([...products, added]);
                setIsAddModalOpen(false);
                setNewProduct({ title: '', price: '', description: '', imageUrl: '', stock: 10 });
            }
        } catch (err) {
            console.error(err);
        }
    };

    if (loading && products.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden lg:flex flex-col">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        Admin
                    </h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === item.id
                                ? 'bg-black text-white shadow-lg shadow-black/10'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-black'
                                }`}
                        >
                            {item.icon}
                            {item.label}
                        </button>
                    ))}
                </nav>
                <div className="p-4 border-t border-gray-100">
                    <button
                        onClick={() => { localStorage.clear(); navigate('/login'); }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 transition-all"
                    >
                        <MdLogout size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-20">
                    <h1 className="text-xl font-bold text-gray-800 capitalize">{activeTab}</h1>
                    <div className="flex items-center gap-4">
                        <div className="relative hidden md:block">
                            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 bg-gray-100 rounded-lg border-none focus:ring-2 focus:ring-purple-500 w-64"
                            />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold border border-purple-200">
                            A
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    {activeTab === 'dashboard' && (
                        <div className="space-y-8">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {stats.map((stat, idx) => (
                                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`p-3 rounded-xl ${stat.color}`}>
                                                {stat.icon}
                                            </div>
                                            <span className="text-xs font-medium text-green-500 bg-green-50 px-2 py-1 rounded-full">+12%</span>
                                        </div>
                                        <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
                                        <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Recent Orders Section */}
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                    <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
                                    <button className="text-sm font-medium text-purple-600 hover:underline">View All</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Product</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Customer</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Total</th>
                                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {orders.slice(0, 5).map(o => (
                                                <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{o.items[0]?.title || 'No Title'}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">{o.username}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-900 font-bold">₹{o.total}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${o.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                                            o.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                                'bg-blue-100 text-blue-700'
                                                            }`}>
                                                            {o.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'products' && (
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                <h2 className="text-lg font-bold text-gray-800">Manage Products</h2>
                                <button
                                    onClick={() => setIsAddModalOpen(true)}
                                    className="btn btn-black btn-sm gap-2"
                                >
                                    <MdAdd size={20} /> Add Product
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Product</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Category</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Price</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Stock</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {products.map(p => (
                                            <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <img src={p.imageUrl} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                                                        <span className="text-sm font-semibold text-gray-900">{p.title}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500 lowercase">Traditional</td>
                                                <td className="px-6 py-4 text-sm font-bold text-gray-900">₹{p.price}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold ${p.stock < 5 ? 'text-red-600 bg-red-50' : 'text-green-600 bg-green-50'}`}>
                                                        {p.stock} In Stock
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex gap-2">
                                                        <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors"><MdSettings /></button>
                                                        <button
                                                            onClick={() => handleDeleteProduct(p._id)}
                                                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                                        >
                                                            <MdDelete />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Add Product Modal */}
                    {isAddModalOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                            <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                                <div className="p-8">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-2xl font-bold text-gray-900">New Saree</h2>
                                        <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600">×</button>
                                    </div>
                                    <form onSubmit={handleAddProduct} className="space-y-4">
                                        <div>
                                            <label className="text-sm font-medium text-gray-700 block mb-1">Title</label>
                                            <input
                                                type="text" required
                                                className="input input-bordered w-full rounded-xl"
                                                value={newProduct.title}
                                                onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-medium text-gray-700 block mb-1">Price (₹)</label>
                                                <input
                                                    type="number" required
                                                    className="input input-bordered w-full rounded-xl"
                                                    value={newProduct.price}
                                                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="text-sm font-medium text-gray-700 block mb-1">Stock</label>
                                                <input
                                                    type="number" required
                                                    className="input input-bordered w-full rounded-xl"
                                                    value={newProduct.stock}
                                                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium text-gray-700 block mb-1">Image URL</label>
                                            <input
                                                type="text" required
                                                className="input input-bordered w-full rounded-xl"
                                                value={newProduct.imageUrl}
                                                onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium text-gray-700 block mb-1">Description</label>
                                            <textarea
                                                className="textarea textarea-bordered w-full rounded-xl h-24"
                                                value={newProduct.description}
                                                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                            ></textarea>
                                        </div>
                                        <div className="flex gap-4 pt-4">
                                            <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn btn-ghost flex-1 rounded-xl">Cancel</button>
                                            <button type="submit" className="btn btn-black flex-1 rounded-xl shadow-lg shadow-black/20">Add Saree</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'orders' && (
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-gray-100">
                                <h2 className="text-lg font-bold text-gray-800">Order Management</h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Customer</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Total</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Details</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {orders.map(o => (
                                            <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 text-sm text-gray-500">{new Date(o.date).toLocaleDateString()}</td>
                                                <td className="px-6 py-4 font-semibold text-sm text-gray-900">{o.username}</td>
                                                <td className="px-6 py-4 text-sm font-bold text-gray-900">₹{o.total}</td>
                                                <td className="px-6 py-4">
                                                    <button
                                                        onClick={() => alert(`Address:\n${o.address?.fullName}\n${o.address?.street}\n${o.address?.city}, ${o.address?.zip}\nPhone: ${o.address?.phone}`)}
                                                        className="text-xs font-bold text-blue-600 hover:underline"
                                                    >
                                                        View Address
                                                    </button>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <select
                                                        value={o.status}
                                                        onChange={(e) => handleStatusUpdate(o._id, e.target.value)}
                                                        className="select select-bordered select-xs w-full max-w-xs focus:ring-0"
                                                    >
                                                        {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                                                            <option key={s} value={s}>{s}</option>
                                                        ))}
                                                    </select>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}


                    {activeTab === 'users' && (
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-gray-100">
                                <h2 className="text-lg font-bold text-gray-800">User Management</h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">User</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Role</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {users.map(u => (
                                            <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                                                            {u.username[0].toUpperCase()}
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-semibold text-gray-900">{u.username}</span>
                                                            <span className="text-xs text-gray-500">{u.email}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold ${u.role === 'admin' ? 'text-purple-600 bg-purple-50' : 'text-gray-600 bg-gray-50'}`}>
                                                        {u.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${u.isBlocked ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                                        {u.isBlocked ? 'Blocked' : 'Active'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <button
                                                        onClick={() => handleBlockUser(u._id, u.isBlocked)}
                                                        className={`btn btn-xs rounded-lg ${u.isBlocked ? 'btn-success btn-outline' : 'btn-error btn-outline'}`}
                                                    >
                                                        {u.isBlocked ? 'Unblock' : 'Block'}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
