import express from "express";

import {
  createCard,
  updateCard,
  deleteCard,
  moveCard
} from "../controllers/cardController.js";

const router = express.Router();

router.post("/", createCard);
router.put("/:id", updateCard);
router.delete("/:id", deleteCard);

// Move card between lists or reorder within a list
router.patch("/:id/move", moveCard);

export default router;