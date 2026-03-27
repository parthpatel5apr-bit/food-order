//backend/cart.js
import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

/* ==========================
   ADD TO CART
========================== */

router.post("/add", async (req, res) => {
  try {
    const { userId, foodId, name, price, quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    // ✅ FIXED OBJECTID COMPARISON
    const existingItem = cart.items.find(
      (item) => item.foodId.toString() === foodId.toString()
    );

    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      cart.items.push({
        foodId,
        name,
        price,
        quantity: quantity || 1,
      });
    }

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ==========================
   REMOVE FROM CART
========================== */
router.post("/remove", async (req, res) => {
  try {
    const { userId, foodId } = req.body;

    if (!userId || !foodId) {
      return res.status(400).json({
        message: "userId and foodId required",
      });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    // Remove item
    cart.items = cart.items.filter(
      (item) => item.foodId !== foodId
    );

    await cart.save();

    res.status(200).json({
      message: "Item removed successfully",
      cart,
    });
  } catch (error) {
    console.error("REMOVE CART ERROR:", error);
    res.status(500).json({
      message: "Error removing item",
    });
  }
});

/* ==========================
   GET CART BY USER
========================== */
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({
      userId: req.params.userId,
    });

    if (!cart) {
      return res.json({
        userId: req.params.userId,
        items: [],
      });
    }

    res.status(200).json(cart);
  } catch (error) {
    console.error("GET CART ERROR:", error);
    res.status(500).json({
      message: "Error fetching cart",
    });
  }
});

/* ==========================
   GET ALL CARTS (ADMIN)
========================== */
router.get("/", async (req, res) => {
  try {
    const carts = await Cart.find();
    res.status(200).json(carts);
  } catch (error) {
    console.error("GET ALL CARTS ERROR:", error);
    res.status(500).json({
      message: "Error fetching carts",
    });
  }
});

export default router;