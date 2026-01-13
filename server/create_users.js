const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');

dotenv.config();

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    isBlocked: { type: Boolean, default: false }
});

const User = mongoose.model('User', UserSchema);

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/onam-saree');
        console.log('MongoDB Connected');

        // Clear existing users to avoid duplicates during dev
        await User.deleteMany({ email: { $in: ['admin@example.com', 'user@example.com'] } });
        console.log('Cleared old test users...');

        const salt = await bcrypt.genSalt(10);

        // Admin
        const adminPass = await bcrypt.hash('admin123', salt);
        const admin = new User({
            username: 'Admin User',
            email: 'admin@example.com',
            password: adminPass,
            role: 'admin'
        });

        // User
        const userPass = await bcrypt.hash('user123', salt);
        const user = new User({
            username: 'Test User',
            email: 'user@example.com',
            password: userPass,
            role: 'user'
        });

        await User.insertMany([admin, user]);
        console.log('✅ Users Created Successfully!');
        console.log('------------------------------------------------');
        console.log('Admin Login: admin@example.com / admin123');
        console.log('User Login:  user@example.com  / user123');
        console.log('------------------------------------------------');

        process.exit(0);
    } catch (err) {
        console.error('Error seeding users:', err);
        process.exit(1);
    }
};

seedUsers();
