/*routes/admin.js*/
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import Menu from "../models/Menu.js";

const router = express.Router();

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });


// ✅ GET ALL ITEMS (THIS WAS MISSING)
router.get("/all-items", async (req, res) => {
  try {
    const items = await Menu.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ✅ CREATE
router.post("/add-item", upload.single("image"), async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    const newItem = new Menu({
      name,
      description,
      price,
      category,
      image: req.file.filename
    });

    await newItem.save();

    res.status(201).json({
      success: true,
      message: "Dish Created!"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});


// ✅ DELETE
router.delete("/delete-item/:id", async (req, res) => {
  try {
    const item = await Menu.findById(req.params.id);

    if (item) {
      fs.unlinkSync(`uploads/${item.image}`);
      await Menu.findByIdAndDelete(req.params.id);

      res.json({
        success: true,
        message: "Item Deleted"
      });
    }

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ✅ UPDATE
router.put("/update-item/:id", upload.single("image"), async (req, res) => {
  try {

    const updateData = { ...req.body };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    await Menu.findByIdAndUpdate(req.params.id, updateData);

    res.json({
      success: true,
      message: "Item Updated"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;