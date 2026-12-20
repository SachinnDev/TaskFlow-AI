
import mongoose from "mongoose";

const boardSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Board title is required"],
      trim: true,
      maxlength: 100
    },

    description: {
      type: String,
      default: "",
      trim: true
    },
  user: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true,
} 
  },
  {
    timestamps: true
  }
);

const Board = mongoose.model("Board", boardSchema);

export default Board;
