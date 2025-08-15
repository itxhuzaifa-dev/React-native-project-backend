const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
    try {
        const { items, total } = req.body;
        const user = req.user; // user from the JWT token (set by verifyToken middleware)

        const order = new Order({
            user: user._id,
            items,
            total,
            status: "pending",
        });

        await order.save();
        res.status(201).json({ message: "Order created successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getOrders = async (req, res) => {
    try {
        const user = req.user; // user from the JWT token
        const orders = await Order.find({ user: user._id });

        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
