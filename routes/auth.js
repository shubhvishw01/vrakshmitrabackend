import express from "express";
import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// -------------------------------
// 2️⃣ ADMIN REGISTER (Only once)
// -------------------------------
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const hashedPass = await bcrypt.hash(password, 10);

    const admin = new Admin({ email, password: hashedPass });
    await admin.save();

    res.json({ message: "Admin created successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// -------------------------------
// 3️⃣ ADMIN LOGIN
// -------------------------------
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(400).json({ error: "Invalid email" });

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) return res.status(400).json({ error: "Wrong password" });

  const token = jwt.sign(
    { id: admin._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({
    message: "Login successful",
    token
  });
});

export default router;
