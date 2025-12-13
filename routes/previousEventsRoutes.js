import express from "express";
import  upload  from "../middleware/upload.js";
import { addPreviousEvent, getPreviousEvents, deletePreviousEvent, updatePreviousEvent } from "../controllers/previousEventsController.js";

const router = express.Router();

router.post("/add", upload.single("image"), addPreviousEvent);
router.get("/", getPreviousEvents);
router.delete("/delete/:id", deletePreviousEvent);
router.put("/update/:id", upload.single("image"), updatePreviousEvent);

export default router;