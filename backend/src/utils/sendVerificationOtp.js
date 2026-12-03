import emailVerificationModel from "../models/emailVerification.model.js";
import { generateOTP, hashOTP, getOTPHtml } from "./otp.js";
import sendEmail from "../services/email.service.js";

async function sendVerificationOTP(user) {
  const otp = generateOTP();
  const otpHash = hashOTP(otp);

  // Remove any previous verification record
  await emailVerificationModel.deleteMany({
    user: user._id
  })

  // Saves new verificaiton record
  await emailVerificationModel.create({
    user: user._id,
    otpHash,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000)
  });

  await sendEmail(
    user.email,
    "Verify your Email",
    `Your OTP is ${otp}`,
    getOTPHtml(otp)
  );

}

export default sendVerificationOTP;
