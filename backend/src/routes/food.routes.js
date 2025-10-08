const express = require('express');
const multer = require('multer');
const { authFoodPartnerMiddleware, authUserMiddleware } = require('../middlewares/auth.middlewares');
const { createFood, validateCreateFood, getFoodItems } = require('../controllers/food.controllers');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST route for creating food (food partners only)
router.post('/', 
    authFoodPartnerMiddleware, 
    upload.single('video'), 
    validateCreateFood,
    createFood
);

// GET route for fetching food items (users only)
router.get("/",
    authUserMiddleware,  // Fixed: removed authMiddleware prefix
    getFoodItems
);

module.exports = router;