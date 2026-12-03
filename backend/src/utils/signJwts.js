import jwt from "jsonwebtoken";

export const generateAccessToken = (sessionId, userId) => {
  return jwt.sign(
    {
      sub: userId.toString(),
      sid: sessionId.toString(),
      type: "access",
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN,
    },
  );
};

export const generateRefreshToken = (sessionId, userId) => {
  return jwt.sign(
    {
      sub: userId.toString(),
      sid: sessionId.toString(),
      type: "refresh",
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN,
    },
  );
};
