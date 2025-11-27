import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: any;
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ message: "unauthorized" });
  const token = auth.slice(7);
  try {
    const jwtSecret = process.env.JWT_SECRET || "change_me";
    const payload = jwt.verify(token, jwtSecret) as any;
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ message: "invalid token" });
  }
}
