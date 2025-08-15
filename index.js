const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/order");

dotenv.config();

const app = express();

app.use(express.json()); // Middleware for parsing JSON
app.use(cors());         // Middleware for enabling CORS

// MongoDB Connection
mongoose
    .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.error("❌ MongoDB connection failed:", err));

// Define Routes
app.use("/api/auth", authRoutes); // Auth routes
app.use("/api/orders", orderRoutes); // Order routes

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
