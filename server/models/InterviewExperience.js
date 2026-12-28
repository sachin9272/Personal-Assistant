import mongoose from "mongoose";

const roundSchema = new mongoose.Schema({
  roundName: { type: String, required: true }, // e.g. "Round 1 - DSA & Coding"
  roundType: { type: String, default: "Technical" }, // Technical, System Design, Behavioral, Assessment
  duration: { type: String, default: "60 mins" },
  interviewer: { type: String, default: "" },
  questions: [{ type: String }],
  feedback: { type: String, default: "" },
  verdict: { type: String, default: "Cleared" }
});

const interviewExperienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true },
    role: { type: String, required: true },
    interviewDate: { type: String, required: true }, // YYYY-MM-DD
    status: {
      type: String,
      enum: ["Offer Received", "Rejected", "In Progress", "Withdrawn", "Ghosted"],
      default: "In Progress"
    },
    difficulty: { type: Number, min: 1, max: 5, default: 3 },
    offerDetails: { type: String, default: "" },
    rounds: [roundSchema],
    overallExperience: { type: String, default: "" },
    keyTakeaways: { type: String, default: "" },
    preparationTips: { type: String, default: "" },
  },
  { timestamps: true }
);

export const InterviewExperience = mongoose.models.InterviewExperience || mongoose.model("InterviewExperience", interviewExperienceSchema);
export default InterviewExperience;
