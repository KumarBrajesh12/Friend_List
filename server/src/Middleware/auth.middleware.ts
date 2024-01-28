import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import UserModel from "../Models/user.model";

const verifyToken = (token: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        reject(err);
      } else {
        resolve(decoded);
      }
    });
  });
};

export const authenticateUser = async (
  req: any,
  res: Response,
  next: NextFunction
) => {
  const token = req.header("Authorization").split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: "Unauthorized - Token not provided" });
  }

  try {
    const decoded: any = await verifyToken(token);

    const user = await UserModel.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({ error: "Unauthorized - User not found" });
    }

    // Attach the user object to the request for further use in the route handlers
    req.user = user;
    next();
  } catch (error) {
    console.error("Error verifying token:", error);
    return res.status(401).json({ error: "Unauthorized - Invalid token" });
  }
};
