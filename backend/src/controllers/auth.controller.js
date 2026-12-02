import userModel from "../models/user.model.js";
import emailVerificationModel from "../models/emailVerification.model.js";
import AppError from "../utils/AppError.js";

/**
 * - Create an account
 * - API: POST /api/auth/register
 */

export const registerUser = async (req, res) => {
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

  

  return res.status(201).json({
    success: true,
    message: "User registered successfully",
    user: user.toPublicJSON()
  });
};

/**
 * - Email Verification (OTP)
 * - API: POST /api/auth/verify-email
 */

export const verifyEmail = async (req, res) => {
  const { email, otp } = req.body;
  
  const user = await userModel.findOne({ email });

  if(!user) {
    throw new AppError("User not found", 404);
  }

  if(user.isVerified) {
    throw new AppError("Email already verified");
  }

  const verification = await emailVerificationModel({
    user: user._id
  });

  if (!verification) {
    throw new AppError("Verification record not found. Please request a new OTP.", 404);
  }
}
