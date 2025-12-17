import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

// POST contact form
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message)
      return res.status(400).json({ success: false, msg: "Missing fields" });

    const contact = await Contact.create({ name, email, phone, message });
    res.json({ success: true, msg: "Contact saved successfully", contact });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

// GET all contacts (for admin dashboard)
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, contacts });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

export default router;
