const foodModel = require('../Models/fooditem');
const storageService = require('../services/storage.service');
const { v4: uuid } = require('uuid');

async function createFood(req, res) {
    try {
        if (!req.foodPartner) {
            return res.status(401).json({ message: "Unauthorized (no food partner context)" });
        }
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ message: "No file uploaded (form-data key must be 'video')." });
        }
        if (!req.body.name || !req.body.description) {
            return res.status(400).json({ message: "name and description required" });
        }

        const uploadResult = await storageService.uploadFile(req.file.buffer, uuid());

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: uploadResult.url,
            foodPartner: req.foodPartner._id
        });

        return res.status(201).json({
            message: "food created successfully",
            food: foodItem
        });
    } catch (err) {
        console.error("createFood error:", err);
        return res.status(500).json({ message: err.message });
    }
}



module.exports = { createFood };module.exports = { createFood };