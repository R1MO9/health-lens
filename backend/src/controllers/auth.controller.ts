import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";
import { ApiError } from "../middleware/errorHandler";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_OPTIONS, signJwt } from "../lib/jwt";
import { LoginInput, SignupInput } from "../validation/auth.schema";

const SALT_ROUNDS = 12;

function toPublicUser(user: { id: string; name: string; email: string; age: number | null; sex: string | null; createdAt: Date }) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    age: user.age,
    sex: user.sex,
    createdAt: user.createdAt,
  };
}

export async function signup(
  req: Request<unknown, unknown, SignupInput>,
  res: Response,
  next: NextFunction
) {
  try {
    const { name, email, password } = req.body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new ApiError(409, "EMAIL_TAKEN", "An account with this email already exists.");
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await prisma.user.create({
      data: { name, email, passwordHash },
    });

    const token = signJwt({ userId: user.id });
    res.cookie(AUTH_COOKIE_NAME, token, AUTH_COOKIE_OPTIONS);

    res.status(201).json({ success: true, data: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
}

export async function login(
  req: Request<unknown, unknown, LoginInput>,
  res: Response,
  next: NextFunction
) {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    const valid = user ? await bcrypt.compare(password, user.passwordHash) : false;

    if (!user || !valid) {
      throw new ApiError(401, "INVALID_CREDENTIALS", "Incorrect email or password.");
    }

    const token = signJwt({ userId: user.id });
    res.cookie(AUTH_COOKIE_NAME, token, AUTH_COOKIE_OPTIONS);

    res.json({ success: true, data: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
}

export function logout(_req: Request, res: Response) {
  res.clearCookie(AUTH_COOKIE_NAME, AUTH_COOKIE_OPTIONS);
  res.json({ success: true, data: null });
}

export async function me(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) {
      throw new ApiError(401, "UNAUTHENTICATED", "Please log in to continue.");
    }
    res.json({ success: true, data: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
}
