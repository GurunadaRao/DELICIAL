import jwt from "jsonwebtoken";

export const signAccessToken = (payload, secret, expiresIn = "15m") => {
  return jwt.sign(payload, secret, { expiresIn });
};

export const verifyToken = (token, secret) => {
  return jwt.verify(token, secret);
};
