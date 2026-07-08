import { NextFunction, Request, Response } from "express";

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}

// Centralized so every route (and axios/Prisma failures bubbling up from
// controllers) return the same JSON error shape to the frontend.
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof ApiError) {
    return res.status(err.status).json({
      success: false,
      code: err.code,
      message: err.message,
    });
  }

  console.error(err);
  return res.status(500).json({
    success: false,
    code: "INTERNAL_ERROR",
    message: "Something went wrong",
  });
}

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    code: "ROUTE_NOT_FOUND",
    message: `Cannot ${req.method} ${req.path}`,
  });
}
