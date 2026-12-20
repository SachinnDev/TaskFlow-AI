
import mongoose from "mongoose";

const cardSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Card title is required"],
      trim: true,
      maxlength: 200
    },

    description: {
      type: String,
      default: ""
    },

    list: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "List",
      required: true
    },

    position: {
      type: Number,
      default: 0
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium"
    },

    dueDate: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

cardSchema.index({ list: 1, position: 1 });

const Card = mongoose.model("Card", cardSchema);

export default Card;
