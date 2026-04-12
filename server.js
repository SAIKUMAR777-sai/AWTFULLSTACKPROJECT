import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import jwt from "jsonwebtoken";
import User from "./models/user.js";
import Order from "./models/Order.js";
import { verifyToken } from "./middleware/auth.js"; // ✅ Our separate security file

const app = express();
const JWT_SECRET = "your_secret_key_123"; // In a real app, use process.env.JWT_SECRET

app.use(cors());
app.use(express.json());

// --- 1. AUTHENTICATION ROUTES (Public) ---

app.post("/users/register", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/users/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    
    if (!user) return res.status(401).json({ error: "Invalid email or password" });

    // ✅ Generate the Token (The "Ticket")
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "1h" });
    
    // Send token and userId to React
    res.json({ token, userId: user._id, name: user.name });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// --- 2. ORDER ROUTES (Protected by verifyToken) ---

// Create a new order
app.post("/orders/:userId", verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { items } = req.body;
    
    // Calculate total from items array
    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    const order = new Order({ 
      user: userId, 
      items, 
      totalAmount, 
      status: "Pending" 
    });
    
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch all orders for a specific user
app.get("/users/:userId/orders", verifyToken, async (req, res) => {
  try {
    // We use req.userId from the middleware to ensure security
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch orders" });
  }
});

// Delete/Cancel an order
app.delete("/orders/:orderId", verifyToken, async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.orderId);
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error during deletion" });
  }
});

// --- 3. DATABASE CONNECTION ---

mongoose.connect("mongodb://localhost:27017/shopDB")
  .then(() => app.listen(5000, () => console.log("✅ Server running on port 5000")))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));