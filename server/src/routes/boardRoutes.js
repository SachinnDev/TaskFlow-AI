import express from "express";

import {
  createBoard,
  getBoards,
  getBoardById,
  updateBoard,
  deleteBoard
} from "../controllers/boardController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all board routes
router.use(protect);

// Create board
router.post("/", createBoard);

// Get all boards
router.get("/", getBoards);

// Get single board
router.get("/:id", getBoardById);

// Update board
router.put("/:id", updateBoard);

// Delete board
router.delete("/:id", deleteBoard);



export default router;