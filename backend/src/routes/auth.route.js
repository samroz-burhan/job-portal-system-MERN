import { Router } from "express";
import validate from "../middlewares/validate.middleware.js";
import authenticate from "../middlewares/auth.middleware.js";

//Controllers imports
import {
  registerUserController,
  verifyEmailController,
  resendOtpController,
  loginController,
  refreshTokenController,
  logoutController,
  changePasswordController,
  forgotPasswordController,
  resetPasswordController,
  verifyResetOtpController,
  getCurrentUserController
} from "../controllers/auth.controller.js";

//Zod Schema Imports
import {
  registerSchema,
  verifyEmailSchema,
  resendOtpSchema,
  loginSchema,
  changePasswordSchema,
  forgotPasswordSchema,
} from "../validations/auth.validator.js";

const authRouter = Router();

// User Registeration API: /api/auth/register
authRouter.post("/register", validate(registerSchema), registerUserController);

// Email Verification (OTP) API: /api/auth/verify-email
authRouter.post(
  "/verify-email",
  validate(verifyEmailSchema),
  verifyEmailController,
);

// Resend OTP to specified email API: /api/auth/resend-otp
authRouter.post("/resend-otp", validate(resendOtpSchema), resendOtpController);

// Login (Sign user in) API: /api/auth/login
authRouter.post("/login", validate(loginSchema), loginController);

// Refresh token rotation API: /api/auth/refresh
authRouter.post("/refresh", refreshTokenController);

// Securely Logout and revoke session API: /api/auth/logout
authRouter.post("/logout", logoutController);

// Change Password API: /api/auth/change-password
authRouter.patch("/change-password", authenticate, validate(changePasswordSchema), changePasswordController);

// Forgot password API: /api/auth/forgot-password
authRouter.post("/forgot-password", validate(forgotPasswordSchema), forgotPasswordController);

// Reset password API: /api/auth/reset-password
authRouter.post("/verify-reset-otp", verifyResetOtpController);

// Reset password API: /api/auth/reset-password
authRouter.post("/reset-password", resetPasswordController);

// Get Currently Authenticated User API: /api/auth/me
authRouter.get("/me", authenticate, getCurrentUserController);

export default authRouter;
