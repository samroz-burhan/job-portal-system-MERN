import { Router } from "express";
import validate from "../middlewares/validate.middleware.js";

//Controllers imports
import { 
    registerUserController,
    verifyEmailController,
    resendOtpController,
    loginController
} from "../controllers/auth.controller.js";


//Zod Schema Imports
import { 
    registerSchema,
    verifyEmailSchema,
    resendOtpSchema,
    loginSchema
} from "../validations/auth.validator.js";

const authRouter = Router();

//User Registeration API: /api/auth/register
authRouter.post("/register", 
    validate(registerSchema),
    registerUserController
);

//Email Verification (OTP) API: /api/auth/verify-email
authRouter.post("/verify-email",
    validate(verifyEmailSchema), 
    verifyEmailController
);


//Resend OTP to specified email API: /api/auth/resend-otp
authRouter.post("/resend-otp",
    validate(resendOtpSchema), 
    resendOtpController
);

//Login (Sign user in) API: /api/auth/login
authRouter.post("/login",
    validate(loginSchema), 
    loginController
);




export default authRouter;