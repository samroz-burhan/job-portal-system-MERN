const mongoose = require("mongoose");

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
    type: String,
    default: null,
  },
  attempts: {
    type: Number,
    default: 0,
  },
});
