const userModel = require('../Models/user');
const bcrypt = require('bcrypt'); 
const foodPartnerModel = require("../Models/foodpartnes");
const jwt = require('jsonwebtoken');
require('dotenv').config();

async function registerUser(req, res) {
    try {
        const { fullName, email, password } = req.body;
        const isUserAlreadyexis = await userModel.findOne({ email });

        if (isUserAlreadyexis) {
            return res.status(400).json({ message: "User already exists" });
        }
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
            fullName,
            email,
            password: hashedPassword,
            likedFoods: [],
            savedFoods: []
        });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        res.cookie("token", token);

        res.status(201).json({
            message: "User registered successfully",
            user: {
                _id: user._id,
                email: user.email,
                fullName: user.fullName
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User does not exist" });
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        res.cookie("token", token);
        res.status(200).json({
            message: "User logged in successfully",
            user: {
                _id: user._id,
                email: user.email,
                fullName: user.fullName
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

async function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({ message: "User logged out successfully" });
}

async function registerFoodPartner(req, res){
    try {
        const { name, email, password, contactName, phone, address } = req.body;
        const isAccountExist = await foodPartnerModel.findOne({ email });
        if (isAccountExist) {
            return res.status(400).json({ message: "Account already exist" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const foodPartner = await foodPartnerModel.create({
            name,
            email,
            password: hashedPassword,
            contactName,
            phone,
            address
        });
        const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET);
        res.cookie("token", token);
        res.status(201).json({
            message: "Food Partner registered successfully",
            foodPartner: {
                _id: foodPartner._id,
                name: foodPartner.name,
                email: foodPartner.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

async function loginFoodPartner(req, res){
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const foodPartner = await foodPartnerModel.findOne({ email });
        if (!foodPartner) {
            return res.status(400).json({ message: "Account does not exist" });
        }
        const isPasswordMatch = await bcrypt.compare(password, foodPartner.password);
        if (!isPasswordMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET);
        res.cookie("token", token);
        res.status(200).json({
            message: "Food Partner logged in successfully",
            foodPartner: {
                _id: foodPartner._id,
                name: foodPartner.name,
                email: foodPartner.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

async function logoutFoodPartnerUser(req, res){
    res.clearCookie("token");
    res.status(200).json({ message: "Food Partner logged out successfully" });
}

module.exports = { 
    registerUser, 
    loginUser, 
    logoutUser, 
    loginFoodPartner, 
    registerFoodPartner, 
    logoutFoodPartnerUser 
};