import mongoose, { Schema, models } from "mongoose";

const ActivitySchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // 🔹 Session timing
    startTime: {
      type: Date,
      required: true,
      index: true,
    },

    endTime: {
      type: Date,
      required: true,
    },

    duration: {
      type: Number, // minutes (calculated in backend)
      required: true,
    },

    // 🔹 Work context
    projectName: {
      type: String,
      default: "Unknown",
      index: true,
    },

    fileName: {
      type: String,
      default: null,
    },

    language: {
      type: String,
      default: "unknown",
      index: true,
    },

    // 🔹 Productivity tracking
    idleTime: {
      type: Number, // seconds (IMPORTANT FIX)
      default: 0,
    },

    activeTime: {
      type: Number, // minutes (derived)
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    // 🔹 Source
    source: {
      type: String,
      enum: ["vscode", "github", "manual"],
      default: "vscode",
    },

    // 🔹 Extra (future analytics)
    date: {
      type: String, // YYYY-MM-DD (for fast streak queries)
      index: true,
    },
  },
  { timestamps: true }
);

export const Activity =
  models.Activity || mongoose.model("Activity", ActivitySchema);