import mongoose from "mongoose"


const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true }, // hash in production
  orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }]
});

export default mongoose.model("User", UserSchema);
