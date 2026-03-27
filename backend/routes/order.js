import express from "express";
const router = express.Router();
import Order from "../models/Order.js";


// ✅ CREATE ORDER
router.post("/create", async (req, res) => {
  try {
    const { userId, items, totalAmount, paymentMethod } = req.body;

    // 🔒 VALIDATION
    if (!userId || !items || items.length === 0 || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    // ✅ CREATE NEW ORDER
    const newOrder = new Order({
      userId,
      items,
      totalAmount,
      paymentMethod,
      status: "Placed", // default status
    });

    // ✅ SAVE TO DB
    await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: newOrder,
    });

  } catch (error) {
    console.error("CREATE ORDER ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error while creating order",
    });
  }
});


// ✅ GET ALL ORDERS (ADMIN)
router.get("/all", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {
    console.error("FETCH ALL ERROR:", error);
    res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
});


// ✅ GET USER ORDERS
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId }).sort({
      createdAt: -1,
    });

    res.status(200).json(orders);

  } catch (error) {
    console.error("FETCH USER ERROR:", error);
    res.status(500).json({
      message: "Failed to fetch user orders",
    });
  }
});


// ✅ UPDATE ORDER STATUS (ADMIN)
router.put("/update-status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        message: "Status is required",
      });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated",
      order: updatedOrder,
    });

  } catch (error) {
    console.error("UPDATE STATUS ERROR:", error);
    res.status(500).json({
      message: "Failed to update order status",
    });
  }
});


// ✅ DELETE ORDER (OPTIONAL - ADMIN)
router.delete("/delete/:id", async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });

  } catch (error) {
    console.error("DELETE ERROR:", error);
    res.status(500).json({
      message: "Failed to delete order",
    });
  }
});


export default router;