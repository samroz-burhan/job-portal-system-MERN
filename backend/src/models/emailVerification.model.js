import mongoose from "mongoose";

const emailVerificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    otpHash: {
      type: String,
      required: true,
    },

    purpose: {
      type: String,
      enum: ["email-verification", "password-reset"],
      required: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Efficient lookup by user and OTP purpose
emailVerificationSchema.index({ user: 1, purpose: 1 });

const emailVerificationModel = mongoose.model(
  "EmailVerification",
  emailVerificationSchema
);

export default emailVerificationModel;