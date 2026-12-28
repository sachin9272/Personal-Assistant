import mongoose from "mongoose";

const dsaProblemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    platform: { type: String, default: "LeetCode" }, // LeetCode, Codeforces, GFG, HackerRank
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Medium" },
    topic: { type: String, default: "Arrays" }, // DP, Graph, Tree, Binary Search, Sliding Window, etc.
    status: { type: String, enum: ["To Do", "In Progress", "Solved", "Need Revision"], default: "Solved" },
    url: { type: String, default: "" },
    approachNotes: { type: String, default: "" },
    timeComplexity: { type: String, default: "" },
    spaceComplexity: { type: String, default: "" },
    solvedAt: { type: Date, default: Date.now },
    revisionCount: { type: Number, default: 0 },
    nextRevisionDate: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.DsaProblem || mongoose.model("DsaProblem", dsaProblemSchema);
