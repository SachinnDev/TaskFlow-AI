
import Board from "../models/Board.js";
import List from "../models/List.js";
import Card from "../models/Card.js";

// CREATE BOARD
export const createBoard = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Board title is required"
      });
    }

    const board = await Board.create({
      title: title.trim(),
      description ,
       user: req.user._id,
    });

    // Create default lists for the new board
    await List.insertMany([
      {
        title: "To Do",
        board: board._id,
        position: 0
      },
      {
        title: "In Progress",
        board: board._id,
        position: 1
      },
      {
        title: "Done",
        board: board._id,
        position: 2
      }
    ]);

    res.status(201).json({
      success: true,
      message: "Board created successfully",
      data: board
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL BOARDS
export const getBoards = async (req, res) => {
  try {
    const boards = await Board.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: boards.length,
      data: boards,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// GET SINGLE BOARD
export const getBoardById = async (req, res) => {
  try {
    const board = await Board.findOne({
  _id: req.params.id,
  user: req.user._id,
});

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found"
      });
    }

    const lists = await List.find({
      board: board._id
    }).sort({ position: 1 });

    const listsWithCards = await Promise.all(
      lists.map(async (list) => {
        const cards = await Card.find({
          list: list._id
        }).sort({ position: 1 });

        return {
          ...list.toObject(),
          cards
        };
      })
    );

    res.status(200).json({
      success: true,
      data: {
        ...board.toObject(),
        lists: listsWithCards
      }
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


// UPDATE BOARD
export const updateBoard = async (req, res) => {
  try {
    const { title, description } = req.body;

    const board = await Board.findOne({
  _id: req.params.id,
  user: req.user._id,
});

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found"
      });
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Board title cannot be empty"
        });
      }

      board.title = title.trim();
    }

    if (description !== undefined) {
      board.description = description;
    }

    await board.save();

    res.status(200).json({
      success: true,
      message: "Board updated successfully",
      data: board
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


// DELETE BOARD
export const deleteBoard = async (req, res) => {
  try {
    const board = await Board.findOne({
  _id: req.params.id,
  user: req.user._id,
});

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found"
      });
    }

    // Find all lists belonging to this board
    const lists = await List.find({
      board: board._id
    }).select("_id");

    const listIds = lists.map((list) => list._id);

    // Delete cards belonging to those lists
    await Card.deleteMany({
      list: { $in: listIds }
    });

    // Delete lists
    await List.deleteMany({
      board: board._id
    });

    // Delete board
    await board.deleteOne();

    res.status(200).json({
      success: true,
      message: "Board and its lists/cards deleted successfully"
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
