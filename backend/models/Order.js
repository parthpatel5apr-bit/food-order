import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // Using String to support both User IDs and guest IDs
  items: [
    {
      name: String,
      price: Number,
      quantity: Number,
      image: String,
    }
  ],
  totalAmount: Number,
  paymentMethod: { type: String, default: "GPay" },
  status: { type: String, default: "Pending" }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);