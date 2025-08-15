const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    token: {
        type: String,  // Store the JWT token
        default: null,
    },
    tokenExpiresAt: {
        type: Date,  // Store the expiration date of the JWT token
        default: null,
    }
});

// Hash password before saving (this logic is as per your earlier setup)
const bcrypt = require("bcryptjs");
UserSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

module.exports = mongoose.model("User", UserSchema);
