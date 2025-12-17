import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import upcomingRoutes from "./routes/upcomingRoutes.js";
import previousEventsRoutes from "./routes/previousEventsRoutes.js";
import authRoutes from "./routes/auth.js";
import volunteerRoute from "./routes/volunteerRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// DB Connect
connectDB();

// Routes
app.use("/api/admin/upcoming", upcomingRoutes);
app.use("/api/admin/previous", previousEventsRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRoutes);
app.use("/api/volunteers", volunteerRoute);
app.use("/api/contact", contactRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));
