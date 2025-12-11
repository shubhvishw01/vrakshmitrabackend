import express from "express";
import { addUpcomingEvent, getUpcomingEvents, deleteUpcomingEvent, updateUpcomingEvent } from "../controllers/upcomingController.js";

const router = express.Router();

router.post("/add", addUpcomingEvent);
router.get("/", getUpcomingEvents);
router.delete("/delete/:id", deleteUpcomingEvent);
router.put("/update/:id", updateUpcomingEvent);

export default router;
