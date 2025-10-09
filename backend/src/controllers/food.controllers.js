const foodModel = require('../Models/fooditem');
const userModel = require('../Models/user');
const foodPartnerModel = require('../Models/foodpartnes');
const storageService = require('../services/storage.service');
const { v4: uuid } = require('uuid');
const { body, validationResult } = require('express-validator');

// Validation middleware
const validateCreateFood = [
    body('name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Name must be between 2-100 characters'),
    body('description')
        .trim()
        .isLength({ min: 10, max: 500 })
        .withMessage('Description must be between 10-500 characters'),
];

async function createFood(req, res) {
    try {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Validation failed",
                errors: errors.array()
            });
        }

        if (!req.foodPartner) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        console.log('Uploading file:', req.file.originalname);
        
        // Upload to ImageKit
        const uploadResult = await storageService.uploadFile(req.file.buffer, uuid());
        
        console.log('Upload result:', uploadResult);

        // Create food item
        const foodItem = await foodModel.create({
            name: req.body.name.trim(),
            description: req.body.description.trim(),
            video: uploadResult.url,
            foodPartner: req.foodPartner._id,
            likeCount: 0,
            savesCount: 0,
            commentsCount: 0
        });

        await foodItem.populate('foodPartner', 'name email');

        return res.status(201).json({
            message: "Food created successfully",
            food: foodItem
        });
    } catch (err) {
        console.error("createFood error:", err);
        return res.status(500).json({ 
            message: "Failed to create food item",
            error: err.message 
        });
    }
}

async function getFoodItems(req, res) {
    try {
        const foodItems = await foodModel.find({})
            .populate('foodPartner', 'name email')
            .sort({ createdAt: -1 });
            
        return res.status(200).json({
            message: "Food items fetched successfully",
            foodItems
        });
    } catch (err) {
        console.error("getFoodItems error:", err);
        return res.status(500).json({ message: err.message });
    }
}

async function likeFood(req, res) {
    try {
        const { foodId } = req.body;
        const userId = req.user._id;

        if (!foodId) {
            return res.status(400).json({ message: "Food ID is required" });
        }

        // Check if food exists
        const food = await foodModel.findById(foodId);
        if (!food) {
            return res.status(404).json({ message: "Food not found" });
        }

        // Check if user already liked this food
        const user = await userModel.findById(userId);
        const alreadyLiked = user.likedFoods?.includes(foodId);

        if (alreadyLiked) {
            // Unlike
            await userModel.findByIdAndUpdate(userId, {
                $pull: { likedFoods: foodId }
            });
            await foodModel.findByIdAndUpdate(foodId, {
                $inc: { likeCount: -1 }
            });
            return res.json({ 
                liked: false, 
                message: "Food unliked",
                likeCount: food.likeCount - 1
            });
        } else {
            // Like
            await userModel.findByIdAndUpdate(userId, {
                $addToSet: { likedFoods: foodId }
            });
            await foodModel.findByIdAndUpdate(foodId, {
                $inc: { likeCount: 1 }
            });
            return res.json({ 
                liked: true, 
                message: "Food liked",
                likeCount: food.likeCount + 1
            });
        }
    } catch (err) {
        console.error("likeFood error:", err);
        return res.status(500).json({ message: err.message });
    }
}

async function saveFood(req, res) {
    try {
        const { foodId } = req.body;
        const userId = req.user._id;

        if (!foodId) {
            return res.status(400).json({ message: "Food ID is required" });
        }

        // Check if food exists
        const food = await foodModel.findById(foodId);
        if (!food) {
            return res.status(404).json({ message: "Food not found" });
        }

        const user = await userModel.findById(userId);
        const alreadySaved = user.savedFoods?.includes(foodId);

        if (alreadySaved) {
            // Unsave
            await userModel.findByIdAndUpdate(userId, {
                $pull: { savedFoods: foodId }
            });
            await foodModel.findByIdAndUpdate(foodId, {
                $inc: { savesCount: -1 }
            });
            return res.json({ 
                saved: false, 
                message: "Food removed from saved",
                savesCount: food.savesCount - 1
            });
        } else {
            // Save
            await userModel.findByIdAndUpdate(userId, {
                $addToSet: { savedFoods: foodId }
            });
            await foodModel.findByIdAndUpdate(foodId, {
                $inc: { savesCount: 1 }
            });
            return res.json({ 
                saved: true, 
                message: "Food saved",
                savesCount: food.savesCount + 1
            });
        }
    } catch (err) {
        console.error("saveFood error:", err);
        return res.status(500).json({ message: err.message });
    }
}

async function getSavedFoods(req, res) {
    try {
        const userId = req.user._id;
        const user = await userModel.findById(userId).populate({
            path: 'savedFoods',
            populate: {
                path: 'foodPartner',
                select: 'name email'
            }
        });

        const savedFoods = user.savedFoods || [];

        return res.json({ 
            message: "Saved foods fetched successfully",
            savedFoods 
        });
    } catch (err) {
        console.error("getSavedFoods error:", err);
        return res.status(500).json({ message: err.message });
    }
}

async function getFoodPartnerProfile(req, res) {
    try {
        const { id } = req.params;
        
        const foodPartner = await foodPartnerModel.findById(id);
        if (!foodPartner) {
            return res.status(404).json({ message: "Food partner not found" });
        }

        const foodItems = await foodModel.find({ foodPartner: id });

        const profileData = {
            _id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email,
            contactName: foodPartner.contactName,
            phone: foodPartner.phone,
            address: foodPartner.address,
            totalItems: foodItems.length,
            totalLikes: foodItems.reduce((sum, item) => sum + (item.likeCount || 0), 0),
            totalSaves: foodItems.reduce((sum, item) => sum + (item.savesCount || 0), 0),
            foodItems
        };

        return res.json({ 
            message: "Food partner profile fetched successfully",
            foodPartner: profileData 
        });
    } catch (err) {
        console.error("getFoodPartnerProfile error:", err);
        return res.status(500).json({ message: err.message });
    }
}

module.exports = { 
    createFood,
    validateCreateFood,
    getFoodItems, 
    likeFood, 
    saveFood, 
    getSavedFoods, 
    getFoodPartnerProfile 
};