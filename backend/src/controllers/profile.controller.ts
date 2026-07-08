import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";
import { UpdateProfileInput } from "../validation/profile.schema";

export async function updateProfile(
  req: Request<unknown, unknown, UpdateProfileInput>,
  res: Response,
  next: NextFunction
) {
  try {
    const user = await prisma.user.update({
      where: { id: req.userId },
      data: req.body,
    });

    const predictions = await prisma.prediction.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 1,
    });

    const totalCheckups = await prisma.prediction.count({ where: { userId: user.id } });

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          age: user.age,
          sex: user.sex,
          createdAt: user.createdAt,
        },
        totalCheckups,
        lastCheckupAt: predictions[0]?.createdAt ?? null,
        latestRiskLevel: predictions[0]?.riskLevel ?? null,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getProfileSummary(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await prisma.user.findUniqueOrThrow({ where: { id: req.userId } });

    const predictions = await prisma.prediction.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 1,
    });

    const totalCheckups = await prisma.prediction.count({ where: { userId: user.id } });

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          age: user.age,
          sex: user.sex,
          createdAt: user.createdAt,
        },
        totalCheckups,
        lastCheckupAt: predictions[0]?.createdAt ?? null,
        latestRiskLevel: predictions[0]?.riskLevel ?? null,
      },
    });
  } catch (err) {
    next(err);
  }
}
