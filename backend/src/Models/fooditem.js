const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true,
        trim: true 
    },
    description: { 
        type: String, 
        required: true,
        trim: true 
    },
    video: { 
        type: String, 
        required: true 
    },
    foodPartner: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'FoodPartner', 
        required: true 
    },
    likeCount: { 
        type: Number, 
        default: 0 
    },
    savesCount: { 
        type: Number, 
        default: 0 
    },
    commentsCount: {
        type: Number,
        default: 0
    },
    comments: [{
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        text: String,
        createdAt: { type: Date, default: Date.now }
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('FoodItem', foodItemSchema);