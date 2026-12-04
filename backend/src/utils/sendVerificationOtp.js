import emailVerificationModel from "../models/emailVerification.model.js";
import { generateOTP, hashOTP, getOTPHtml } from "./otp.js";
import sendEmail from "../services/email.service.js";

async function sendVerificationOTP(user) {
  const otp = generateOTP();
  const otpHash = hashOTP(otp);

  // Remove previous email verification OTP
  await emailVerificationModel.deleteMany({
    user: user._id,
    purpose: "email-verification",
  });

  // Save new email verification OTP
  await emailVerificationModel.create({
    user: user._id,
    otpHash,
    purpose: "email-verification",
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
  });

  // Send OTP to user's email
  await sendEmail(
    user.email,
    "Verify your Email",
    `Your OTP is ${otp}`,
    getOTPHtml(otp)
  );
}

export default sendVerificationOTP;