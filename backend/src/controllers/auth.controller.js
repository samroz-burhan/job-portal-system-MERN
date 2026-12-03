import mongoose from "mongoose";
import jwt from "jsonwebtoken"
import userModel from "../models/user.model.js";
import emailVerificationModel from "../models/emailVerification.model.js";
import sessionModel from "../models/session.model.js";
import AppError from "../utils/AppError.js";
import sendVerificationOTP from "../utils/sendVerificationOtp.js";
import { verifyOTP } from "../utils/otp.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/signJwts.js";
import { hashToken } from "../utils/hashJwts.js";

/**
 * - Create an account
 * - API: POST /api/auth/register
 */

export const registerUserController = async (req, res) => {
  const { fullName, email, password, role, termsAccepted } = req.body;

  const isUserAlreadyExists = await userModel.findOne({ email });

  if (isUserAlreadyExists) {
    throw new AppError("User already exists with this email", 409);
  }

  const user = await userModel.create({
    fullName,
    email,
    password,
    role,
    termsAccepted,
    termsAcceptedAt: new Date(),
  });

  //sending verification code to user (./services/sendVerificationOtp.js)
  await sendVerificationOTP(user);

  return res.status(201).json({
    success: true,
    message:
      "Almost done! Please verify your email to complete your registration.",
    user: user.toPublicJSON(),
  });
};

/**
 * - Email Verification (OTP)
 * - API: POST /api/auth/verify-email
 */

export const verifyEmailController = async (req, res) => {
  const { email, otp } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (user.isVerified) {
    throw new AppError("Email already verified", 400);
  }

  const verification = await emailVerificationModel.findOne({
    user: user._id,
  });

  if (!verification) {
    throw new AppError(
      "Verification record not found. Please request a new OTP.",
      404,
    );
  }

  if (verification.expiresAt <= new Date()) {
    throw new AppError("OTP has expired. Please request a new one.", 400);
  }

  if (verification.attempts >= 5) {
    throw new AppError(
      "Maximum OTP attempts exceeded. Please request a new OTP.",
      429,
    );
  }

  //verifying OTP
  const isValidOTP = verifyOTP(otp, verification.otpHash);

  if (!isValidOTP) {
    verification.attempts += 1;
    await verification.save();
    throw new AppError("Invalid verification code", 400);
  }

  //if verified
  user.isVerified = true;
  await user.save();

  //Delete OTP record
  await emailVerificationModel.deleteOne({
    _id: verification._id,
  });

  return res.status(200).json({
    success: true,
    message: "Email verified successfully!",
  });
};

/**
 * - Resend otp for Email Verification
 * - API: POST /api/auth/resend-otp
 */

export const resendOtpController = async (req, res) => {
  const { email } = req.body;

  const user = await userModel.findOne({ email });
  if (!user) {
    throw new AppError("User not found!", 404);
  }

  if (user.isVerified) {
    throw new AppError("Email already verified", 400);
  }

  await sendVerificationOTP(user);

  return res.status(200).json({
    success: true,
    message: "A new verification code has been sent to your email.",
  });
};

/**
 * - Login (Sign user in)
 * - API: POST /api/auth/login
 */

export const loginController = async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  if (!user.isVerified) {
    throw new AppError("Please verify your email before logging in", 403);
  }

  // Generate a session ID
  const sessionId = new mongoose.Types.ObjectId();

  // Generate both tokens
  const refreshToken = generateRefreshToken(sessionId, user._id);
  const accessToken = generateAccessToken(sessionId, user._id);

  // Hash the refresh token
  const refreshTokenHash = hashToken(refreshToken);

  // Get refresh token expiration
  const decodedToken = jwt.decode(refreshToken);
  const expiresAt = new Date(decodedToken.exp * 1000);

  // Store the session
  await sessionModel.create({
    _id: sessionId,
    user: user._id,
    refreshTokenHash,
    ip: req.ip || null,
    userAgent: req.get("user-agent") || null,
    expiresAt,
  });

  res.cookie('refresh-token', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'Strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 Days
  })

  res.status(200).json({
    message: "User logged in successfully",
    accessToken,
  })

};


