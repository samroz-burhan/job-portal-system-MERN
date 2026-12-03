
import mongoose from "mongoose";

const emailVerificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },

  otpHash: {
    type: String,
    required: true,
  },
  
  expiresAt: {
    type: Date,
    required: true,
    expires: 0,
  },

  attempts: {
    type: Number,
    default: 0,
  },
});

const emailVerificationModel = mongoose.model(
  "Verification",
  emailVerificationSchema
);

export default emailVerificationModel;
