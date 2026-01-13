import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('products');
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
        fetchData(activeTab);
    }, [activeTab]);

    const fetchData = async (tab) => {
        setLoading(true);
        try {
            let url = '';
            if (tab === 'products') url = 'http://localhost:5000/api/sarees';
            if (tab === 'orders') url = 'http://localhost:5000/api/admin/orders';
            if (tab === 'users') url = 'http://localhost:5000/api/users';

            const res = await fetch(url, { headers: getHeaders() });
            const data = await res.json();

            if (tab === 'products') setProducts(data);
            if (tab === 'orders') setOrders(data);
            if (tab === 'users') setUsers(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Product Actions
    const handleDeleteProduct = async (id) => {
        if (!window.confirm("Delete this product?")) return;
        await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE', headers: getHeaders() });
        fetchData('products');
    };

    // Order Actions
    const handleStatusUpdate = async (id, status) => {
        await fetch(`http://localhost:5000/api/admin/orders/${id}/status`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify({ status })
        });
        fetchData('orders');
    };

    // User Actions
    const handleBlockUser = async (id, currentStatus) => {
        await fetch(`http://localhost:5000/api/users/${id}/block`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify({ isBlocked: !currentStatus })
        });
        fetchData('users');
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                <button onClick={() => {
                    localStorage.clear();
                    navigate('/login');
                }} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Logout</button>
            </div>

            <div className="flex gap-4 mb-6">
                {['products', 'orders', 'users'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 rounded-full font-bold capitalize ${activeTab === tab ? 'bg-black text-white' : 'bg-white text-gray-700'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
                {loading ? <p>Loading...</p> : (
                    <>
                        {activeTab === 'products' && (
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b">
                                        <th className="p-3">Image</th>
                                        <th className="p-3">Title</th>
                                        <th className="p-3">Price</th>
                                        <th className="p-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(p => (
                                        <tr key={p._id} className="border-b hover:bg-gray-50">
                                            <td className="p-3"><img src={p.imageUrl} alt="" className="w-12 h-12 object-cover rounded" /></td>
                                            <td className="p-3 text-black font-medium">{p.title}</td>
                                            <td className="p-3">₹{p.price}</td>
                                            <td className="p-3">
                                                <button onClick={() => handleDeleteProduct(p._id)} className="text-red-600 hover:text-red-800">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}

                        {activeTab === 'orders' && (
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b">
                                        <th className="p-3">Date</th>
                                        <th className="p-3">User</th>
                                        <th className="p-3">Total</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Items</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(o => (
                                        <tr key={o._id} className="border-b hover:bg-gray-50">
                                            <td className="p-3 text-black">{new Date(o.date).toLocaleDateString()}</td>
                                            <td className="p-3 text-black font-medium">{o.username}</td>
                                            <td className="p-3 text-black">₹{o.total}</td>
                                            <td className="p-3">
                                                <select
                                                    value={o.status}
                                                    onChange={(e) => handleStatusUpdate(o._id, e.target.value)}
                                                    className="border rounded p-1"
                                                >
                                                    {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                                                        <option key={s} value={s}>{s}</option>
                                                    ))}
                                                </select>
                                            </td>
                                            <td className="p-3 text-black">{o.items?.length || 0} items</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}

                        {activeTab === 'users' && (
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b">
                                        <th className="p-3">Username</th>
                                        <th className="p-3">Email</th>
                                        <th className="p-3">Role</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => (
                                        <tr key={u._id} className="border-b hover:bg-gray-50">
                                            <td className="p-3 text-black font-medium">{u.username}</td>
                                            <td className="p-3 text-black">{u.email}</td>
                                            <td className="p-3 text-black">{u.role}</td>
                                            <td className="p-3">
                                                <span className={`px-2 py-1 rounded text-xs ${u.isBlocked ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                                    {u.isBlocked ? 'Blocked' : 'Active'}
                                                </span>
                                            </td>
                                            <td className="p-3">
                                                <button
                                                    onClick={() => handleBlockUser(u._id, u.isBlocked)}
                                                    className={`font-bold ${u.isBlocked ? 'text-green-600' : 'text-red-600'}`}
                                                >
                                                    {u.isBlocked ? 'Unblock' : 'Block'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
