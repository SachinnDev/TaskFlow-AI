
import express from "express";
import { getBoardSummary } from "../controllers/aiController.js";

const router = express.Router();

// Generate AI summary for a board
router.post("/boards/:boardId/summary", getBoardSummary);

export default router;
