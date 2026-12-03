import { createHmac, timingSafeEqual } from "crypto";

// Hash refresh token
export const hashToken = (token) => {
  return createHmac("sha256", process.env.REFRESH_TOKEN_SECRET)
    .update(token)
    .digest("hex");
};

// Compare refresh token with stored hash
export const verifyTokenHash = (token, tokenHash) => {
  const enteredHash = hashToken(token);

  const enteredBuffer = Buffer.from(enteredHash, "hex");
  const storedBuffer = Buffer.from(tokenHash, "hex");

  if (enteredBuffer.length !== storedBuffer.length) {
    return false;
  }

  return timingSafeEqual(enteredBuffer, storedBuffer);
};