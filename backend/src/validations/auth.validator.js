import { z } from "zod";

// REGISTER VALIDATION
export const registerSchema = z.object({

    fullName: z
        .string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name cannot exceed 50 characters"),

    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Please provide a valid email"),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters"),

    role: z
        .enum(["student", "recruiter"]),

    termsAccepted: z
        .literal(true, {
            error: "You must accept Terms and Privacy Policy",
        }),

}).strict();

// LOGIN VALIDATION
export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Please provide a valid email"),

    password: z
        .string()
        .min(1, "Password is required"),

}).strict();

// VERIFICATION OTP VALIDATION
export const verifyEmailSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Please provide a valid email"),

    otp: z
        .string()
        .regex(/^\d{6}$/, "OTP must be exactly 6 digits"),

}).strict();

// RESEND OTP VALIDATION
export const resendOtpSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Please provide a valid email"),

}).strict();

// CHANGE PASSWORD VALIDATION
export const changePasswordSchema = z.object({
    currentPassword: z
        .string()
        .min(1, "Current password is required"),

    newPassword: z
        .string()
        .min(8, "New password must be at least 8 characters")
        .max(72, "Password cannot exceed 72 characters"),

}).strict()
.refine(
    (data) => data.currentPassword !== data.newPassword,
    {
        message: "New password must be different from current password",
        path: ["newPassword"],
    }
);

// FORGOT PASSWORD VALIDATION
export const forgotPasswordSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Please provide a valid email"),

}).strict();

// RESET PASSWORD VALIDATION
// export const resetPasswordSchema = z.object({
//     email: z
//         .string()
//         .trim()
//         .toLowerCase()
//         .email("Please provide a valid email"),

//     otp: z
//         .string()
//         .regex(/^\d{6}$/, "OTP must be exactly 6 digits"),

//     newPassword: z
//         .string()
//         .min(8, "New password must be at least 8 characters")
//         .max(72, "Password cannot exceed 72 characters"),

// }).strict();