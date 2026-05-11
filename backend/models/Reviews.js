const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    id: { type: String, required: true },
    productId: { type: String, required: true },
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    image: { type: String, required: false }
   
}, { timestamps: true });
const Reviews = mongoose.model("Reviews", userSchema);
module.exports = Reviews;