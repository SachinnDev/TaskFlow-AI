
import express from "express";

import {
  createCard,
  updateCard,
  deleteCard,
  moveCard
} from "../controllers/cardController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createCard);
router.put("/:id", updateCard);
router.delete("/:id", deleteCard);
router.patch("/:id/move", moveCard);

export default router;
