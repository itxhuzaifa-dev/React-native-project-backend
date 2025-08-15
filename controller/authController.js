const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");



// User Signup
exports.signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists!" });
        }

        // Create and save new user
        const user = new User({ username, email, password });
        await user.save();

        res.status(201).json({ message: "User created successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find the user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "Email not register Please Sign up" });
        }

        // Check if the password matches
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect Password" });
        }

        // Generate a new JWT token
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1h", // You can adjust the expiration time here
        });

        // Store the token and its expiration in the database
        user.token = token;
        user.tokenExpiresAt = new Date(Date.now() + 60 * 60 * 1000); // Token expires in 1 hour
        await user.save();

        // Send the token to the client
        res.status(200).json({
            message: "Logged in successfully",
            token: token,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


exports.logout = async (req, res) => {
    try {
        const user = req.user; // User data added by verifyToken middleware

        // Clear the token and expiration fields
        user.token = null;
        user.tokenExpiresAt = null;
        await user.save();

        res.status(200).json({ message: "Logged out successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
