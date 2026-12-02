import userModel from "../models/user.model.js";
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
  });

  return res.status(201).json({
    success: true,
    message: "User registered successfully",
    user: user.toPublicJSON()
  });
};
