
import express from "express";
import { getBoardSummary } from "../controllers/aiController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

// Generate AI summary for a board
router.post("/boards/:boardId/summary", getBoardSummary);

export default router;
