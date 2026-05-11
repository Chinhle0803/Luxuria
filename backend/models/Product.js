const mongoose = require("mongoose"); 
const productDetailsSchema = new mongoose.Schema({
    mainStoneType: { type: String },
    mainStoneSize: { type: Number },
    mainStonCount:{type:Number},
    subStonType: { type: String},
    subStonCount:{type:Number},
    gender: { type: String },
    brand: { type: String },
    weight: { type: Number },
    size: { type: Number}
},{id: false});
const productSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },  
    category: { type: String, required: true },
    image: [{type: String, required: true}],
    details: {type: productDetailsSchema, required: true}
    },{timestamps: true});
const Product = mongoose.model("Product", productSchema);
module.exports = Product;