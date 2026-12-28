import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    url: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "System Design",
        "DSA & Algorithms",
        "Frontend & React",
        "Backend & DevOps",
        "AI & Machine Learning",
        "Career & Interview",
        "Finance & Investing",
        "Health & Fitness",
        "General / Life",
      ],
      default: "System Design",
    },
    type: {
      type: String,
      enum: ["Article / Blog", "Video", "GitHub Repo", "Documentation", "Cheat Sheet", "Paper / Book", "Tool"],
      default: "Article / Blog",
    },
    tags: [{ type: String }],
    summary: { type: String, default: "" },
    status: {
      type: String,
      enum: ["To Read", "Reading", "Archived / Mastered"],
      default: "To Read",
    },
    isFavorite: { type: Boolean, default: false },
    savedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Resource || mongoose.model("Resource", resourceSchema);
