import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["income", "expense"], required: true },
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: {
      type: String,
      enum: ["Salary", "Freelance", "Investment", "Food", "Rent & Bills", "Tech & Gear", "Education", "Fitness", "Entertainment", "Other"],
      default: "Other",
    },
    date: { type: Date, default: Date.now },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

const financialGoalSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    targetAmount: { type: Number, required: true },
    currentAmount: { type: Number, default: 0 },
    deadline: { type: Date },
    category: { type: String, default: "Savings" }, // Savings, Investment, Asset, Emergency Fund
    status: { type: String, enum: ["active", "completed"], default: "active" },
  },
  { timestamps: true }
);

export const Transaction = mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema);
export const FinancialGoal = mongoose.models.FinancialGoal || mongoose.model("FinancialGoal", financialGoalSchema);
