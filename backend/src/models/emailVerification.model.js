import mongoose from "mongoose";
import crypto from "crypto";

const emailVerificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  otpHash: {
    type: String,
    default: null,
  },
  expiresAt: {
    type: Date,
    default: null,
  },
  attempts: {
    type: Number,
    default: 0,
  },
});

emailVerificationSchema.pre("save", async function () {
  if (!this.isModified("otpHash") || !this.otpHash) return;
  return (this.otpHash = crypto
    .createHash("sha256")
    .update(this.otpHash)
    .digest("hex"));
});

emailVerificationSchema.index(
  { user: 1 },
  { unique: true }
);

const emailVerificationModel = mongoose.model(
  "Verification",
  emailVerificationSchema,
);

export default emailVerificationModel;
