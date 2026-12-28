import mongoose from "mongoose";

const recruiterContactSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Hiring Manager" },
    email: { type: String, required: true },
    company: { type: String, default: "Tech Company" },
    role: { type: String, default: "Software Engineer" },
    linkedinUrl: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Uncontacted", "Scheduled", "Sent", "Replied"],
      default: "Uncontacted",
    },
    lastContactedAt: { type: Date },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

const scheduledEmailSchema = new mongoose.Schema(
  {
    recipientEmail: { type: String, required: true },
    recipientName: { type: String, default: "Hiring Manager" },
    company: { type: String, default: "Tech Company" },
    subject: { type: String, required: true },
    body: { type: String, required: true },
    status: {
      type: String,
      enum: ["scheduled", "sent", "failed", "cancelled"],
      default: "scheduled",
    },
    scheduledFor: { type: Date, required: true },
    sentAt: { type: Date },
    error: { type: String, default: "" },
  },
  { timestamps: true }
);

export const RecruiterContact =
  mongoose.models.RecruiterContact || mongoose.model("RecruiterContact", recruiterContactSchema);
export const ScheduledEmail =
  mongoose.models.ScheduledEmail || mongoose.model("ScheduledEmail", scheduledEmailSchema);
