require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require('./routers/productRoutes');
const userRoutes = require("./routers/userRoutes");
const orderRoutes = require("./routers/orderRoutes");
const customerRoutes = require("./routers/customerRoutes");
const reviewsRoutes = require("./routers/reviewsRoutes");

const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/reviews", reviewsRoutes);
const port = process.env.PORT || 3000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
    res.send("Welcome to Product API with MongoDB!");
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});