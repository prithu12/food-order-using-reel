const foodModel = require('../Models/fooditem');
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
        // Check validation results
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Validation failed",
                errors: errors.array()
            });
        }

        if (!req.foodPartner) {
            return res.status(401).json({ message: "Unauthorized (no food partner context)" });
        }

        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ message: "No file uploaded (form-data key must be 'video')." });
        }

        // Check for duplicate food name by this food partner
        const existingFood = await foodModel.findOne({
            name: req.body.name.trim(),
            foodPartner: req.foodPartner._id
        });

        if (existingFood) {
            return res.status(409).json({
                message: "A food item with this name already exists for your account"
            });
        }

        // Validate file type and size
        const allowedMimeTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/wmv', 'image/jpeg', 'image/png', 'image/gif'];
        if (!allowedMimeTypes.includes(req.file.mimetype)) {
            return res.status(400).json({
                message: "Invalid file type. Only video and image files are allowed."
            });
        }

        const maxFileSize = 50 * 1024 * 1024; // 50MB
        if (req.file.size > maxFileSize) {
            return res.status(400).json({
                message: "File size too large. Maximum 50MB allowed."
            });
        }

        const uploadResult = await storageService.uploadFile(req.file.buffer, uuid());

        const foodItem = await foodModel.create({
            name: req.body.name.trim(),
            description: req.body.description.trim(),
            video: uploadResult.url,
            foodPartner: req.foodPartner._id
        });

        return res.status(201).json({
            message: "Food created successfully",
            food: foodItem
        });
    } catch (err) {
        console.error("createFood error:", err);
        return res.status(500).json({ message: err.message });
    }
}

async function getFoodItems(req, res) {
    try {
        const foodItems = await foodModel.find({});
        return res.status(200).json({
            message: "Food items fetched successfully",
            foodItems
        });
    } catch (err) {
        console.error("getFoodItems error:", err);
        return res.status(500).json({ message: err.message });
    }
}

module.exports = { createFood, validateCreateFood, getFoodItems };