const express = require('express');
const multer = require('multer');
const { authFoodPartnerMiddleware } = require('../middlewares/auth.middlewares');
const foodController = require('../controllers/food.controllers');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/', authFoodPartnerMiddleware, upload.single('video'), foodController.createFood);

module.exports = router;