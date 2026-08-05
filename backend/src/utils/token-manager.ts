import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload, SignOptions, VerifyErrors } from "jsonwebtoken";
import { COOKIE_NAME } from "./constants.js";

const getJwtSecret = (): string => {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    throw new Error("JWT_SECRET environment variable is not set");
  }
  return jwtSecret;
};

export const createToken = (
  id: string,
  email: string,
  expiresIn: SignOptions["expiresIn"]
) => {
  const payload = { id, email };
  const token = jwt.sign(payload, getJwtSecret(), {
    expiresIn,
  });
  return token;
};

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.signedCookies[`${COOKIE_NAME}`];
  if (!token || token.trim() === "") {
    return res.status(401).json({ message: "Token Not Received" });
  }
  return new Promise<void>((resolve, reject) => {
    return jwt.verify(
      token,
      getJwtSecret(),
      (err: VerifyErrors | null, success: JwtPayload | string | undefined) => {
        if (err) {
          reject(err.message);
          return res.status(401).json({ message: "Token Expired" });
        } else {
          resolve();
          res.locals.jwtData = success;
          return next();
        }
      }
    );
  });
};
