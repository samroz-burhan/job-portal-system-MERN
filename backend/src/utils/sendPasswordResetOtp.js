import emailVerificationModel from "../models/emailVerification.model.js";
import { generateOTP, hashOTP, getOTPHtml } from "./otp.js";
import sendEmail from "../services/email.service.js";

async function sendPasswordResetOTP(user) {
  const otp = generateOTP();
  const otpHash = hashOTP(otp);

  // Remove previous password reset OTP
  await emailVerificationModel.deleteMany({
    user: user._id,
    purpose: "password-reset",
  });

  // Save new password reset OTP
  await emailVerificationModel.create({
    user: user._id,
    otpHash,
    purpose: "password-reset",
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
  });

  // Send OTP to user's email
  await sendEmail(
    user.email,
    "Password Reset OTP",
    `Your password reset OTP is ${otp}`,
    getOTPHtml(otp)
  );
}

export default sendPasswordResetOTP;