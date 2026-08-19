import mongoose from "mongoose";

const puzzleSchema = new mongoose.Schema(
  {
    initialGrid: { type: [[Number]], required: true },
    solvedGrid: { type: [[Number]], required: false },
    solved: { type: Boolean, required: true },
    solveTimeMs: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Puzzle", puzzleSchema);
