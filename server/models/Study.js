import mongoose from "mongoose";

const studyTopicSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subject: { type: String, default: "System Design" }, // System Design, OS, DBMS, CN, Fullstack, AI
    status: { type: String, enum: ["Not Started", "In Progress", "Completed"], default: "In Progress" },
    targetHours: { type: Number, default: 10 },
    completedHours: { type: Number, default: 0 },
    resources: [{ title: String, url: String }],
    notes: { type: String, default: "" },
    deadline: { type: Date },
  },
  { timestamps: true }
);

const studySessionSchema = new mongoose.Schema(
  {
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: "StudyTopic" },
    topicTitle: { type: String, default: "General Study" },
    durationMinutes: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

export const StudyTopic = mongoose.models.StudyTopic || mongoose.model("StudyTopic", studyTopicSchema);
export const StudySession = mongoose.models.StudySession || mongoose.model("StudySession", studySessionSchema);
