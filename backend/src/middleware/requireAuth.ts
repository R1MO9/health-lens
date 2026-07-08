import { NextFunction, Request, Response } from "express";
import { AUTH_COOKIE_NAME, verifyJwt } from "../lib/jwt";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.[AUTH_COOKIE_NAME];

  if (!token) {
    return res.status(401).json({
      success: false,
      code: "UNAUTHENTICATED",
      message: "Please log in to continue.",
    });
  }

  try {
    const payload = verifyJwt(token);
    req.userId = payload.userId;
    next();
  } catch {
    return res.status(401).json({
      success: false,
      code: "UNAUTHENTICATED",
      message: "Your session has expired. Please log in again.",
    });
  }
}
