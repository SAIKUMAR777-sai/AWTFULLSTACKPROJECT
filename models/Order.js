import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [{
    productId: Number,
    name: String,
    price: Number,
    image: String, // ✅ Must be here!
    quantity: Number
  }],
  totalAmount: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Order", orderSchema);