const mongoose = require("mongoose");
const User = require("./User");
const Customer = require("./Customer");

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    products: [
        {
            id: { type: Number, required: true },
            name: { type: String, required: true },
            price: { type: Number, required: true },
            image: { type: String, required: true },
            qty: { type: Number, required: true }
        }
    ],
    totalPrice: { type: Number, required: true },
    shippingAddress: { type: String, required: true },
    paymentMethod: { type: String, required: true },
    status: { type: String, required: true, default: "Pending" }
}, { timestamps: true });
const Order = mongoose.model("Order", orderSchema);

module.exports = Order;