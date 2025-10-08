const foodPartnerModel = require("../Models/foodpartnes");
const jwt = require("jsonwebtoken");
const userModel = require("../Models/user");

async function authFoodPartnerMiddleware(req, res, next) {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Please login first" });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const fp = await foodPartnerModel.findById(decoded.id);
        if (!fp) return res.status(401).json({ message: "Food partner not found" });
        req.foodPartner = fp;
        next();
    } catch {
        return res.status(401).json({ message: "Invalid token" });
    }
}
async function authUserMiddleware(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Please login first" });
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }
        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
}

module.exports = { authFoodPartnerMiddleware, authUserMiddleware };