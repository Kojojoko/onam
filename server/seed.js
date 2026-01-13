const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const SareeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    price: Number,
    imageUrl: String,
    source: String
});
const Saree = mongoose.model('Saree', SareeSchema);

// Real scraped URLs from Google Images (Kerala Kasavu Saree)
const scrapedImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSDta0Z1FYNvXcw51dZYjcVzC2rUFZ-rDoLQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPmhmgL2EEcpJYiYhB76w9Paa8fyLjJnFhSg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-368QeKV45Cj6-E0jrzEradAqphxT34IZdQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScnHR76XBwX2dq8Qd4qjwWtw6KWl5F7GvSww&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzoBhmsEglRUiP17t-QnTDpxDuEla40cfkzA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe8_i5EWbG_ynbm3n-rhJazn-qxvm-ejI3CQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbI4b8P3rbNgMnnA5dB6aTpS7pa-lVEu6Q6g&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAai1N8uK4z1YY5M4PXsAKn6uNroLBY_G44g&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjwwOm5odgIL_5zaGxIMCmKwyqiSn39BGopA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhqwMuG7Gno377dWNxA173fZxIYEwWw8O2BA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhmRKhqYkzuBlCt3yEqbgdkfixIVA3SRw-BQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWGvMDoodreUSwmteqCh6jVhEA4IGkntnsZg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJUtc1In3gf9nl5uASVTNZby4xwI3CJdnyIg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSsgL6eJM60uxaDqS9EsLOWKWmb9j5WD6Z5w&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR7y6ZpIJg38MBBNMqRW7rVUBLn4VqtojcJg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_WiOVUI78OmuO_BKqYccVQWUjoQVP60pNrA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrQAvoC1QNw7QdC1UYDJvWlV_PGjwyoEN0sQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvsN5t1u8AFjNvlpQbflOpJLfNsYlCTG3lxg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYRa0SkaouGzdIGyf-WL1uvVd_TbxXIzdq-A&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvSo1VAOa45U-ghEtLNpNibsYe0ACxysp4Dg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgcNBJaz8UDnBMj-kT0IFJ6FBO9vJNQ1VRVA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfTehFMmCsWIlNOW7JshO2HxuWFBF-ZD5JdQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxvhadQ13ISRdWbrkxXPDSYB9b2pYda_joyg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYIOzPoYRIWLfQsWFYvOZBu-DQ_s527BdlEw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEQ6_hHPYUeHde6YdH1EWGugArQwvEPYqsBg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg4X6ao39alR29K2fChGx-XBmIdpAqreoZSA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkaYDqKpdbVmazMNAMtR4Ow1M3H6L2dORiZQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2ZxdCT6WvOeyouzlERPfLT_1JgN-DJaqOzA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwqFXfDZtV8QnUCO5FWxJKOMaxe1ZpRIFJVw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoOOJnjo8_XqJhh7nc40clmE4xeOjSPaaf_g&s"
];

const adjectives = ["Classic", "Premium", "Royal", "Elegant", "Traditional", "Modern", "Festive", "Designer", "Handwoven", "Pure"];
const materials = ["Kasavu", "Cotton", "Tissue Silk", "Linen", "Zari", "Set Saree"];

const generateSarees = () => {
    const sarees = [];
    for (let i = 0; i < scrapedImages.length; i++) {
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
        const mat = materials[Math.floor(Math.random() * materials.length)];
        const img = scrapedImages[i];

        sarees.push({
            title: `${adj} Kerala ${mat} Saree ${i + 1}`,
            description: `Authentic Kerala ${mat.toLowerCase()} saree with traditional designs. Perfect for weddings and Onam celebrations.`,
            price: Math.floor(Math.random() * (4500 - 1500 + 1)) + 1500,
            imageUrl: img,
            source: "Google Images"
        });
    }
    return sarees;
};

const scrapedData = generateSarees();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/onam-saree')
    .then(async () => {
        console.log('Connected to MongoDB for Seeding...');
        try {
            await Saree.deleteMany({});
            console.log('Cleared existing sarees.');

            await Saree.insertMany(scrapedData);
            console.log(`Seeded ${scrapedData.length} sarees with REAL scraped image URLs.`);

            process.exit(0);
        } catch (err) {
            console.error('Seeding failed:', err);
            process.exit(1);
        }
    })
    .catch(err => {
        console.error('Mongo Connection Error:', err);
        process.exit(1);
    });
