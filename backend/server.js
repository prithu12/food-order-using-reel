const mongoose = require('mongoose');
const app = require('./src/app');
require('dotenv').config();

const PORT = process.env.PORT || 3001;

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log('✅ MongoDB Connected Successfully');
    
    // Start server only after DB connection
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        console.log(`📱 API Health: http://localhost:${PORT}/api/health`);
        console.log(`🔐 Auth Routes: http://localhost:${PORT}/api/auth/*`);
        console.log(`🍽️ Food Routes: http://localhost:${PORT}/api/food/*`);
    });
})
.catch((error) => {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Promise Rejection:', err);
    process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    process.exit(1);
});
