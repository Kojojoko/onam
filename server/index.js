const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/onam-saree')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB Connection Error:', err));

const jwt = require('jsonwebtoken');

// User Schema
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    isBlocked: { type: Boolean, default: false }
});
const User = mongoose.model('User', UserSchema);

// Order Schema
const OrderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    username: String, // Snapshot
    items: Array,
    total: Number,
    address: Object,
    status: { type: String, enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], default: 'Pending' },
    date: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', OrderSchema);

// Saree Schema (Product)
const SareeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    price: Number,
    imageUrl: String,
    stock: { type: Number, default: 10 },
    source: String
});
const Saree = mongoose.model('Saree', SareeSchema);

// Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, 'secretkey_should_be_in_env', (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

const isAdmin = async (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }
    next();
};

// Routes

// 1. Auth
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role: role || 'user'
        });

        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        if (user.isBlocked) return res.status(403).json({ message: 'Your account has been blocked.' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id, role: user.role, username: user.username }, 'secretkey_should_be_in_env', { expiresIn: '1h' });

        res.json({ token, user: { id: user._id, username: user.username, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// 2. Products (Public Read, Admin Write)
app.get('/api/sarees', async (req, res) => {
    try {
        const sarees = await Saree.find();
        res.json(sarees);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/products', authenticateToken, isAdmin, async (req, res) => {
    try {
        const newProduct = new Saree(req.body);
        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

app.put('/api/products/:id', authenticateToken, isAdmin, async (req, res) => {
    try {
        const updated = await Saree.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

app.delete('/api/products/:id', authenticateToken, isAdmin, async (req, res) => {
    try {
        await Saree.findByIdAndDelete(req.params.id);
        res.json({ message: "Product deleted" });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

// 3. Orders (User Place, Admin Manage)
app.post('/api/orders', authenticateToken, async (req, res) => {
    try {
        const { items, total, address } = req.body;
        const newOrder = new Order({
            userId: req.user.id,
            username: req.user.username,
            items,
            total,
            address
        });
        await newOrder.save();
        res.status(201).json({ message: "Order placed successfully", orderId: newOrder._id });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

app.get('/api/orders', authenticateToken, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).sort({ date: -1 });
        res.json(orders);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

app.get('/api/admin/orders', authenticateToken, isAdmin, async (req, res) => {
    try {
        const orders = await Order.find().sort({ date: -1 });
        res.json(orders);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

app.put('/api/admin/orders/:id/status', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json(order);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

// 4. User Management (Admin Block)
app.get('/api/users', authenticateToken, isAdmin, async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

app.put('/api/users/:id/block', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { isBlocked } = req.body;
        await User.findByIdAndUpdate(req.params.id, { isBlocked });
        res.json({ message: `User ${isBlocked ? 'Blocked' : 'Unblocked'}` });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/sarees/seed', async (req, res) => {
    try {
        await Saree.deleteMany({});
        const seedData = req.body.sarees;
        await Saree.insertMany(seedData);
        res.status(201).json({ message: 'Seeded successfully', count: seedData.length });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
