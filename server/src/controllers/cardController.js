
import mongoose from "mongoose";
import Card from "../models/Card.js";
import List from "../models/List.js";
import Board from "../models/Board.js";

const findOwnedList = async (listId, userId) => {
  const list = await List.findById(listId);

  if (!list) return null;

  const board = await Board.findOne({
    _id: list.board,
    user: userId,
  });

  return board ? list : null;
};

// CREATE CARD
export const createCard = async (req, res) => {
  try {
    const {
      title,
      description,
      list,
      priority,
      dueDate
    } = req.body;

    if (!title || !title.trim() || !list) {
      return res.status(400).json({
        success: false,
        message: "Card title and list ID are required"
      });
    }

    const listExists = await findOwnedList(list, req.user._id);

    if (!listExists) {
      return res.status(404).json({
        success: false,
        message: "List not found"
      });
    }

    const lastCard = await Card.findOne({ list })
      .sort({ position: -1 });

    const position = lastCard
      ? lastCard.position + 1
      : 0;

    const card = await Card.create({
      title: title.trim(),
      description,
      list,
      position,
      priority,
      dueDate
    });

    res.status(201).json({
      success: true,
      message: "Card created successfully",
      data: card
    });

  } catch (error) {
    if (error.name === "CastError" || error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// UPDATE CARD

export const updateCard = async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      dueDate
    } = req.body;

    const card = await Card.findById(req.params.id);

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found"
      });
    }

    const ownedList = await findOwnedList(
      card.list,
      req.user._id
    );

    if (!ownedList) {
      return res.status(404).json({
        success: false,
        message: "Card not found"
      });
    }

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Card title cannot be empty"
        });
      }

      card.title = title.trim();
    }

    if (description !== undefined) {
      card.description = description;
    }

    if (priority !== undefined) {
      card.priority = priority;
    }

    if (dueDate !== undefined) {
      card.dueDate = dueDate || null;
    }

    await card.save();

    res.status(200).json({
      success: true,
      message: "Card updated successfully",
      data: card
    });

  } catch (error) {
    if (
      error.name === "CastError" ||
      error.name === "ValidationError"
    ) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE CARD

export const deleteCard = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found"
      });
    }

    const ownedList = await findOwnedList(
      card.list,
      req.user._id
    );

    if (!ownedList) {
      return res.status(404).json({
        success: false,
        message: "Card not found"
      });
    }

    await card.deleteOne();

    res.status(200).json({
      success: true,
      message: "Card deleted successfully"
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid card ID"
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// MOVE AND REORDER CARD
export const moveCard = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { targetListId, newPosition } = req.body;

    if (
      !targetListId ||
      !Number.isInteger(newPosition) ||
      newPosition < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid targetListId and newPosition are required"
      });
    }

    let movedCard;

    await session.withTransaction(async () => {
      const card = await Card.findById(req.params.id)
        .session(session);

      if (!card) {
        const error = new Error("Card not found");
        error.statusCode = 404;
        throw error;
      }

      const sourceList = await List.findById(card.list)
        .session(session);

      const targetList = await List.findById(targetListId)
        .session(session);
      
const sourceBoard = await Board.findOne({
  _id: sourceList?.board,
  user: req.user._id
}).session(session);

const targetBoard = await Board.findOne({
  _id: targetList?.board,
  user: req.user._id
}).session(session);

if (!sourceBoard || !targetBoard) {
  const error = new Error("List not found");
  error.statusCode = 404;
  throw error;
}

      if (!targetList) {
        const error = new Error("Target list not found");
        error.statusCode = 404;
        throw error;
      }

      if (
        !sourceList ||
        sourceList.board.toString() !== targetList.board.toString()
      ) {
        const error = new Error(
          "Cards can only be moved between lists of the same board"
        );
        error.statusCode = 400;
        throw error;
      }

      const sourceListId = card.list.toString();
      const destinationListId = targetList._id.toString();

      // Fetch cards from the source list
      const sourceCards = await Card.find({
        list: sourceList._id,
        _id: { $ne: card._id }
      })
        .sort({ position: 1 })
        .session(session);

      // Same-list reorder or cross-list move
      let destinationCards;

      if (sourceListId === destinationListId) {
        destinationCards = sourceCards;
      } else {
        destinationCards = await Card.find({
          list: targetList._id
        })
          .sort({ position: 1 })
          .session(session);
      }

      // Insert card at requested position
      const safePosition = Math.min(
        newPosition,
        destinationCards.length
      );

      destinationCards.splice(safePosition, 0, card);

      // Update destination positions
      const destinationUpdates = destinationCards.map(
        (item, index) => ({
          updateOne: {
            filter: { _id: item._id },
            update: {
              $set: {
                list: targetList._id,
                position: index
              }
            }
          }
        })
      );

      if (destinationUpdates.length > 0) {
        await Card.bulkWrite(destinationUpdates, { session });
      }

      // Reorder remaining source cards after cross-list movement
      if (sourceListId !== destinationListId) {
        const sourceUpdates = sourceCards.map(
          (item, index) => ({
            updateOne: {
              filter: { _id: item._id },
              update: {
                $set: { position: index }
              }
            }
          })
        );

        if (sourceUpdates.length > 0) {
          await Card.bulkWrite(sourceUpdates, { session });
        }
      }

      movedCard = {
        ...card.toObject(),
        list: targetList._id,
        position: safePosition
      };
    });

    res.status(200).json({
      success: true,
      message: "Card moved successfully",
      data: movedCard
    });

  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message
    });
  } finally {
    await session.endSession();
  }
};
