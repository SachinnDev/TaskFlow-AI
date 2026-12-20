
import Board from "../models/Board.js";
import List from "../models/List.js";
import Card from "../models/Card.js";
import { generateBoardSummary } from "../services/aiService.js";

export const getBoardSummary = async (req, res) => {
  try {
    const { boardId } = req.params;

    // 1. Find the board
    const board = await Board.findOne({
  _id: boardId,
  user: req.user._id,
});

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }

    // 2. Find all lists belonging to this board
    const lists = await List.find({ board: boardId }).sort({
      position: 1,
    });

    // 3. Find cards belonging to these lists
    const listIds = lists.map((list) => list._id);

    const cards = await Card.find({
      list: { $in: listIds },
    }).sort({ position: 1 });

    // 4. Organize board data for AI
    const boardData = {
      title: board.title,
      description: board.description,
      lists: lists.map((list) => ({
        title: list.title,
        tasks: cards
          .filter(
            (card) => card.list.toString() === list._id.toString()
          )
          .map((card) => ({
            title: card.title,
            description: card.description,
            priority: card.priority,
            dueDate: card.dueDate,
          })),
      })),
    };

    // 5. Generate AI summary
    const summary = await generateBoardSummary(boardData);

    res.status(200).json({
      success: true,
      summary,
    });
  } catch (error) {
    console.error("AI Summary Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate board summary",
    });
  }
};
