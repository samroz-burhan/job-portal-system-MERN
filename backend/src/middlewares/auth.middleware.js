import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";

const authenticate = (req, res, next) => {
  const authHeaders = req.headers["authorization"];

  if (!authHeaders) {
    throw new AppError("You are not authenticated", 401);
  }

  const [scheme, accessToken] = authHeaders.trim().split(/\s+/);

  if (scheme !== "Bearer" || !accessToken) {
    throw new AppError("You are not authenticated", 401);
  }

  const decoded = jwt.verify(
    accessToken,
    process.env.ACCESS_TOKEN_SECRET
  );

  req.user = decoded;

  next();
};


export default authenticate