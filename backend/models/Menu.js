import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true, enum: ["Starters", "Main Course", "Veg", "Non-Veg"] },
  image: { type: String, required: true }, // IMPORTANT: Stores ONLY the filename (e.g., "171025.jpg")
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Menu", menuSchema);