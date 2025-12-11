import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import upcomingRoutes from "./routes/upcomingRoutes.js";
import previousEventsRoutes from "./routes/previousEventsRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

dotenv.config();

// DB Connect
connectDB();

// Routes
app.use("/api/admin/upcoming", upcomingRoutes);
app.use("/api/admin/previous", previousEventsRoutes);
app.use("/uploads", express.static("uploads"));

app.listen(process.env.PORT || 5000, () => console.log("Server running on port 5000"));
