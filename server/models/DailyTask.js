import mongoose from "mongoose";

const dailyTaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    date: { type: String, required: true }, // Format: YYYY-MM-DD
    completed: { type: Boolean, default: false },
    priority: { type: String, enum: ["high", "medium", "low"], default: "medium" },
    category: { type: String, default: "Work" }, // Work, DSA, Study, Outreach, Fitness, Personal
    timeEstimate: { type: String, default: "30m" },
    notes: { type: String, default: "" },
    order: { type: Number, default: 0 },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

export const DailyTask = mongoose.models.DailyTask || mongoose.model("DailyTask", dailyTaskSchema);
export default DailyTask;
