const express = require('express');
const multer = require('multer');
const { authFoodPartnerMiddleware, authUserMiddleware } = require('../middlewares/auth.middlewares');
const { 
    createFood, 
    getFoodItems, 
    likeFood, 
    saveFood, 
    getSavedFoods, 
    getFoodPartnerProfile 
} = require('../controllers/food.controllers');

const router = express.Router();

// Multer config for file uploads
const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/quicktime'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only video files are allowed.'), false);
        }
    }
});

// Food CRUD routes
router.post('/', authFoodPartnerMiddleware, upload.single('mama'), createFood);
router.get('/', getFoodItems);

// User interaction routes
router.post('/like', authUserMiddleware, likeFood);
router.post('/save', authUserMiddleware, saveFood);
router.get('/saved', authUserMiddleware, getSavedFoods);

// Food partner profile
router.get('/partner/:id', getFoodPartnerProfile);

// Get foods by food partner
router.get('/partner/:id/foods', async (req, res) => {
    try {
        const { id } = req.params;
        const foodModel = require('../Models/fooditem');
        const foods = await foodModel.find({ foodPartner: id }).populate('foodPartner', 'name email');
        res.json({ 
            message: 'Foods fetched successfully',
            foods 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;