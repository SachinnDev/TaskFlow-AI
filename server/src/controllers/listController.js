
import List from "../models/List.js";
import Card from "../models/Card.js";
import Board from "../models/Board.js";

// CREATE LIST
export const createList = async (req, res) => {
  try {
    const { title, board } = req.body;

    if (!title || !title.trim() || !board) {
      return res.status(400).json({
        success: false,
        message: "List title and board ID are required"
      });
    }

    const boardExists = await Board.findById(board);

    if (!boardExists) {
      return res.status(404).json({
        success: false,
        message: "Board not found"
      });
    }

    const lastList = await List.findOne({ board })
      .sort({ position: -1 });

    const position = lastList
      ? lastList.position + 1
      : 0;

    const list = await List.create({
      title: title.trim(),
      board,
      position
    });

    res.status(201).json({
      success: true,
      message: "List created successfully",
      data: list
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid board ID"
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// UPDATE LIST
export const updateList = async (req, res) => {
  try {
    const { title } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Valid list title is required"
      });
    }

    const list = await List.findByIdAndUpdate(
      req.params.id,
      { title: title.trim() },
      {
        new: true,
        runValidators: true
      }
    );

    if (!list) {
      return res.status(404).json({
        success: false,
        message: "List not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "List updated successfully",
      data: list
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid list ID"
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE LIST
export const deleteList = async (req, res) => {
  try {
    const list = await List.findById(req.params.id);

    if (!list) {
      return res.status(404).json({
        success: false,
        message: "List not found"
      });
    }

    // Delete all cards belonging to this list
    await Card.deleteMany({
      list: list._id
    });

    // Delete list
    await list.deleteOne();

    res.status(200).json({
      success: true,
      message: "List and its cards deleted successfully"
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid list ID"
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
