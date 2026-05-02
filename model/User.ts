import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema(
  {
    firstName: String,
    lastName: String,

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      default: null, // ❗ OAuth users won't have password
    },

    provider: {
      type: String, // "credentials" | "google" | "github"
      default: "credentials",
    },

    githubAccessToken: {
      type: String,
      default: null,
    },

    githubUsername: {
      type: String,
      default: null,
    },

    githubConnected: {
      type: Boolean,
      default: false,
    },

    image: {
    type: String,
    default: "",
  },

  vscodeConnected: {
    type: Boolean,
    default: false,
  },
  
  },
  { timestamps: true }
);

export const User = models.User || mongoose.model("User", UserSchema);