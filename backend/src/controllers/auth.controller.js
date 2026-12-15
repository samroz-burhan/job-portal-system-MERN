import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import otpModel from "../models/otp.model.js";
import sessionModel from "../models/session.model.js";
import AppError from "../utils/AppError.js";
import sendVerificationOTP from "../utils/sendVerificationOtp.js";
import sendPasswordResetOTP from "../utils/sendPasswordResetOtp.js";
import { verifyOTP } from "../utils/otp.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/signJwts.js";
import { hashToken, verifyTokenHash } from "../utils/hashJwts.js";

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

  const verification = await otpModel.findOne({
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
  await otpModel.deleteOne({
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

  res.cookie("refresh-token", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 Days
  });

  res.status(200).json({
    message: "User logged in successfully",
    accessToken,
  });
};

/**
 * - Token rotation (generate new refresh and access token)
 * - API: POST /api/auth/refresh
 */

export const refreshTokenController = async (req, res) => {
  const refreshToken = req.cookies["refresh-token"];

  if (!refreshToken) {
    throw new AppError("Refresh token is required", 401);
  }

  // Verify the Refresh Token
  const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

  // Find the corresponding session.
  const session = await sessionModel.findById(decoded.sid);

  if (!session) {
    throw new AppError("Session not found", 401);
  }

  if (session.isRevoked || session.expiresAt <= new Date()) {
    throw new AppError("Session expired or revoked", 401);
  }

  // Verify stored token hash
  const isTokenHashValid = verifyTokenHash(
    refreshToken,
    session.refreshTokenHash,
  );

  if (!isTokenHashValid) {
    throw new AppError("Invalid Token", 401);
  }

  // Generate new tokens
  const newRefreshToken = generateRefreshToken(decoded.sid, decoded.sub);
  const newAccessToken = generateAccessToken(decoded.sid, decoded.sub);

  const newRefreshTokenHash = hashToken(newRefreshToken);
  session.refreshTokenHash = newRefreshTokenHash;
  await session.save();

  const newDecodedToken = jwt.decode(newRefreshToken);
  const expiresAt = new Date(newDecodedToken.exp * 1000);

  res.cookie("refresh-token", newRefreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
    maxAge: Math.max(0, expiresAt.getTime() - Date.now()), // 7 Days
  });

  return res.status(200).json({
    success: true,
    message: "Token rotation successfull",
    accessToken: newAccessToken,
  });
};

/**
 * - Logging user out securely
 * - API: POST /api/auth/logout
 */

export const logoutController = async (req, res) => {
  const refreshToken = req.cookies["refresh-token"];

  if (!refreshToken) {
    throw new AppError("Refresh token is missing", 401);
  }

  const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET); //userId = sub, sessionId = sid

  const session = await sessionModel.findById(decoded.sid);

  if (!session) {
    throw new AppError("Session not found", 401);
  }

  if (session.user.toString() !== decoded.sub) {
    throw new AppError("Invalid session ownership", 401);
  }

  const isTokenHashValid = verifyTokenHash(
    refreshToken,
    session.refreshTokenHash,
  );

  if (!isTokenHashValid) {
    throw new AppError("Invalid refresh token hash", 401);
  }

  if (session.isRevoked || session.expiresAt <= new Date()) {
    throw new AppError("Session expired or revoked", 401);
  }

  session.isRevoked = true;
  await session.save();

  res.clearCookie("refresh-token", {
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

/**
 * - Change user password
 * - API: POST /api/auth/change-password
 */

export const changePasswordController = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.sub;

  const user = await userModel.findById(userId).select("+password");

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const isPasswordValid = await user.comparePassword(currentPassword);

  if (!isPasswordValid) {
    throw new AppError("Invalid current password entered", 401);
  }

  user.password = newPassword;
  await user.save();

  //Revoke sessions with previous password
  await sessionModel.updateMany(
    {
      user: userId,
      isRevoked: false,
    },
    { $set: { isRevoked: true } },
  );

  res.clearCookie("refresh-token", {
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
  });

  return res.status(200).json({
    success: true,
    message: "Password changed successfully. Please log in again.",
  });
};

/**
 * - Forgot password
 * - API: POST /api/auth/forgot-password
 */

export const forgotPasswordController = async (req, res) => {
  const { email } = req.body;
  const user = await userModel.findOne({ email });

  if (user?.isVerified) {
    await sendPasswordResetOTP(user);
  }

  res.status(200).json({
    success: true,
    message:
      "If an account exists with this email, a password reset code will be sent.",
  });
};

/**
 * - Verify and reset otp sent through forgot password (called after forgot password /forgot-password)
 * - API: POST /api/auth/verify-reset-otp
 */

export const verifyResetOtpController = async (req, res) => {
  const { email, otp } = req.body;

  const user = await userModel.findOne({ email });

  if (!user || !user.isVerified) {
    throw new AppError("Invalid or expired OTP", 400);
  }

  // Find password-reset OTP
  const otpRecord = await otpModel.findOne({
    user: user._id,
    purpose: "password-reset",
  });

  if (!otpRecord) {
    throw new AppError("Invalid or expired OTP", 400);
  }

  // Check expiration
  if (otpRecord.expiresAt <= new Date()) {
    await otpRecord.deleteOne();
    throw new AppError("OTP has expired", 400);
  }

  // Check maximum attempts
  if (otpRecord.attempts >= 5) {
    throw new AppError("Maximum OTP attempts exceeded", 429);
  }

  const isValidOTP = verifyOTP(otp, otpRecord.otpHash);

  if (!isValidOTP) {
    otpRecord.attempts += 1;
    await otpRecord.save();
    throw new AppError("Invalid OTP", 400);
  }

  await otpModel.deleteOne({
    _id: otpRecord._id,
  });

  // Act as a prove for successfull reset
  const resetToken = jwt.sign(
    {
      sub: user._id.toString(),
      purpose: "password-reset",
    },
    process.env.RESET_TOKEN_SECRET,
    {
      expiresIn: "5m",
    },
  );

  user.resetTokenHash = hashToken(resetToken);
  await user.save();

  return res.status(200).json({
    success: true,
    message: "OTP verified successfully",
    resetToken,
  });
};

/**
 * - Reset password (called right after /verify-reset-otp )
 * - API: POST /api/auth/forgot-password
 */

export const resetPasswordController = async (req, res) => {
  const { newPassword, confirmPassword } = req.body;

  // 1. Extract reset token
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Reset token is required", 401);
  }

  const resetToken = authHeader.split(" ")[1];

  // 2. Verify JWT
  let decoded = jwt.verify(resetToken, process.env.RESET_TOKEN_SECRET);
  if (!decoded) {
    throw new AppError("Invalid or expired reset token", 401);
  }

  // 3. Check token purpose
  if (decoded.purpose !== "password-reset") {
    throw new AppError("Invalid reset token", 401);
  }

  // 4. Validate passwords
  if (!newPassword || !confirmPassword) {
    throw new AppError("Both password fields are required", 400);
  }

  if (newPassword !== confirmPassword) {
    throw new AppError("Passwords do not match", 400);
  }

  // 5. Find user
  const user = await userModel.findById(decoded.sub).select("+resetTokenHash");

  if (!user || !user.resetTokenHash) {
    throw new AppError("Invalid or already used reset token", 401);
  }

  // 6. Verify reset token hash
  const isTokenValid = verifyTokenHash(resetToken, user.resetTokenHash);

  if (!isTokenValid) {
    throw new AppError("Invalid reset token", 401);
  }

  // 7. Update password
  user.password = newPassword;

  // Make reset token unusable again
  user.resetTokenHash = null;

  await user.save();

  // 8. Revoke previous sessions
  await sessionModel.updateMany(
    {
      user: user._id,
      isRevoked: false,
    },
    {
      $set: { isRevoked: true },
    },
  );

  // 9. Success response
  return res.status(200).json({
    success: true,
    message: "Password reset successfully. Please log in again.",
  });
};

/**
 * - Get Me (called right after /login ) to check if this is current user and give its data
 * - API: POST /api/auth/me
 */

export const getCurrentUserController = async (req, res) => {
  const userId = req.user.sub;
  const user = await userModel.findById(userId);
  if (!user) {
    throw new AppError("User not found", 404);
  }
  return res.status(200).json({
    success: true,
    message: "User retrieved successfully",
    user: user.toPublicJSON(),
  });
};
