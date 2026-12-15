
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";
import sessionModel from "../models/session.model.js";

const authenticate = async (req, res, next) => {
  const authHeaders = req.headers.authorization;

  if (!authHeaders) {
    throw new AppError("You are not authenticated", 401);
  }

  const [scheme, accessToken] = authHeaders.trim().split(/\s+/);

  if (scheme !== "Bearer" || !accessToken) {
    throw new AppError("Invalid authorization header", 401);
  }

  let decoded;

  try {
    decoded = jwt.verify(
      accessToken,
      process.env.ACCESS_TOKEN_SECRET
    );
  } catch (error) {
    throw new AppError("Invalid or expired access token", 401);
  }

  // Ensure the required JWT claims exist
  if (
    !decoded.sub ||
    !decoded.sid ||
    !mongoose.Types.ObjectId.isValid(decoded.sub) ||
    !mongoose.Types.ObjectId.isValid(decoded.sid)
  ) {
    throw new AppError("Invalid access token payload", 401);
  }

  // Verify that the session belongs to this user and is active
  const session = await sessionModel.findOne({
    _id: decoded.sid,
    user: decoded.sub,
    isRevoked: false,
    expiresAt: { $gt: new Date() },
  });

  if (!session) {
    throw new AppError("Session is invalid or expired", 401);
  }

  // Attach authenticated user information to request
  req.user = decoded;

  next();
};

export default authenticate;
