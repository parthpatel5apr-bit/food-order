// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from 'url';
import bcrypt from "bcryptjs";

// Routes imports
import User from "./models/user.js"; 
import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import cartRoutes from "./routes/cart.js";
import orderRoutes from "./routes/order.js";
import userRoutes from "./routes/user.js"; // ✅ NEW IMPORT

dotenv.config();
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json()); 
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes); // ✅ FIXES THE 404 ERROR

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected ✅");

    try {
      // AUTO CREATE/UPDATE ADMIN
      const adminEmail = "admin@gmail.com";
      const hashedPassword = await bcrypt.hash("123456", 10);
      
      const admin = await User.findOneAndUpdate(
        { email: adminEmail },
        { 
          name: "Admin User", 
          email: adminEmail, 
          password: hashedPassword, 
          role: "admin" 
        },
        { upsert: true, new: true, runValidators: true }
      );

      if (admin) {
        console.log("✅ Admin Ready (admin@gmail.com / 123456)");
      }
    } catch (adminError) {
      console.error("❌ Error setting up Admin user:", adminError.message);
    }

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
  });