import express from "express";
import Volunteer from "../models/Volunteer.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Submit volunteer
router.post("/", upload.single("profileImage"), async (req, res) => {
  try {
    const { name, email, mobile, city, reason } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const volunteer = await Volunteer.create({
      name,
      email,
      mobile,
      city,
      reason,
      profileImage: req.file.path, // ✅ Cloudinary URL
    });

    res.status(201).json({ success: true, volunteer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get all volunteers(Admin)

router.get("/", async (req, res) => {
  const volunteers = await Volunteer.find().sort({ createdAt: -1 });
  res.json(volunteers);
});

// Approve volunteer
router.put("/:id/approve", async (req, res) => {
  await Volunteer.findByIdAndUpdate(req.params.id, { approved: true });
  res.json({ success: true });
});

// Delete volunteer (Admin)
router.delete("/:id", async (req, res) => {
  try {
    await Volunteer.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Volunteer removed" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
