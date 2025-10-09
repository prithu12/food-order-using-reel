const mongoose = require('mongoose');

require('dotenv').config();

function connectDB() {
    const uri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/food-app';
    if (!process.env.MONGODB_URI && !process.env.MONGO_URI) {
        console.warn('Warning: MONGODB_URI (or MONGO_URI) is not set. Falling back to local MongoDB at', uri);
    }

    mongoose.connect(uri)
        .then(() => {
            console.log("MongoDB connected");
        })
        .catch((err) => {
            console.log("MongoDB connection error:", err);
        })
}

module.exports = connectDB;