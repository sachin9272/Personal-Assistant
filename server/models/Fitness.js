import mongoose from "mongoose";

const fitnessLogSchema = new mongoose.Schema(
  {
    date: { type: Date, default: Date.now },
    workoutType: { type: String, default: "Push Day" }, // Push, Pull, Legs, Cardio, Upper, Lower, Rest
    durationMinutes: { type: Number, default: 60 },
    caloriesBurned: { type: Number, default: 400 },
    waterIntakeLiters: { type: Number, default: 2.5 },
    currentWeightKg: { type: Number },
    exercises: [
      {
        name: { type: String, required: true },
        sets: { type: Number, default: 3 },
        reps: { type: Number, default: 10 },
        weightKg: { type: Number, default: 0 },
      },
    ],
    energyScore: { type: Number, min: 1, max: 10, default: 8 }, // 1-10 rating
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.FitnessLog || mongoose.model("FitnessLog", fitnessLogSchema);
