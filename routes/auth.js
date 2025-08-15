const express = require("express");
const { signup, login, logout } = require("../controller/authController");
const verifyToken = require("../middleware/verifyToken");

const router = express.Router();

// User Signup Route
router.post("/signup", signup);

// User Login Route
router.post("/login", login);

// User Logout Route (protected by JWT verification)
router.post("/logout", verifyToken, logout);

module.exports = router;
