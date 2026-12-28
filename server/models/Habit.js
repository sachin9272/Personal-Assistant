import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: "Productivity" }, // Productivity, Health, Learning, Mindset
    icon: { type: String, default: "CheckCircle" },
    targetFrequency: { type: String, default: "daily" },
    streak: { type: Number, default: 0 },
    bestStreak: { type: Number, default: 0 },
    completedDates: [{ type: String }], // format: YYYY-MM-DD
  },
  { timestamps: true }
);

const dailyScoreSchema = new mongoose.Schema(
  {
    date: { type: String, required: true, unique: true }, // YYYY-MM-DD
    score: { type: Number, default: 85 }, // 0 to 100
    productivityHours: { type: Number, default: 6 },
    sleepHours: { type: Number, default: 7.5 },
    mood: { type: String, default: "Focused" }, // Great, Focused, Neutral, Tired, Stressed
    wins: [{ type: String }],
    tomorrowGoals: [{ type: String }],
  },
  { timestamps: true }
);

export const Habit = mongoose.models.Habit || mongoose.model("Habit", habitSchema);
export const DailyScore = mongoose.models.DailyScore || mongoose.model("DailyScore", dailyScoreSchema);
