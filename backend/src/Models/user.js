const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
    },
    likedFoods: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FoodItem'
    }],
    savedFoods: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FoodItem'
    }]
},{
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);