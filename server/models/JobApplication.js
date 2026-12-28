import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: true },
    role: { type: String, required: true },
    location: { type: String, default: "Remote / Hybrid" },
    stage: {
      type: String,
      enum: ["Wishlist", "Applied", "Online Assessment", "Technical Round", "Managerial/HR", "Offer", "Rejected"],
      default: "Applied",
    },
    salaryRange: { type: String, default: "" },
    applicationDate: { type: Date, default: Date.now },
    jobUrl: { type: String, default: "" },
    referral: { type: String, default: "" },
    nextEventDate: { type: Date },
    nextEventTitle: { type: String, default: "" },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.JobApplication || mongoose.model("JobApplication", jobApplicationSchema);
