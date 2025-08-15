const express = require("express");
const { createOrder, getOrders } = require("../controller/orderController");
const verifyToken = require("../middleware/verifyToken");

const router = express.Router();

// Create Order Route (protected by JWT verification)
router.post("/", verifyToken, createOrder);

// Get All Orders Route (protected by JWT verification)
router.get("/", verifyToken, getOrders);

module.exports = router;
