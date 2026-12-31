import mongoose from "mongoose";

export const INQUIRY_TYPES = ["job", "training", "collaboration", "other"];

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    subject: { type: String, required: true, trim: true, maxlength: 120 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    inquiryType: { type: String, enum: INQUIRY_TYPES, default: "other" },

    // Delivery tracking — lets you see in the DB if an email failed.
    emailStatus: { type: String, enum: ["pending", "sent", "failed"], default: "pending" },
    emailError: { type: String, default: "" },

    ip: { type: String, default: "" },
    userAgent: { type: String, default: "" },
  },
  { timestamps: true },
);

export const Contact = mongoose.model("Contact", contactSchema);
