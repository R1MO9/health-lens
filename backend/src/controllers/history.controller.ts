import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";
import { ApiError } from "../middleware/errorHandler";
import { buildFactorBreakdown, buildSuggestions, buildSummary, buildTrend, MODEL_VALIDATION_NOTE, FactorInput } from "../services/insights";

export async function listHistory(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.userId as string;
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(req.query.pageSize) || 10));

    const [total, predictions] = await Promise.all([
      prisma.prediction.count({ where: { userId } }),
      prisma.prediction.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
    ]);

    res.json({
      success: true,
      data: predictions,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getHistoryDetail(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.userId as string;
    const prediction = await prisma.prediction.findUnique({ where: { id: req.params.id } });

    if (!prediction || prediction.userId !== userId) {
      throw new ApiError(404, "NOT_FOUND", "Prediction not found");
    }

    const previous = await prisma.prediction.findFirst({
      where: { userId, module: prediction.module, createdAt: { lt: prediction.createdAt } },
      orderBy: { createdAt: "desc" },
      select: { riskScore: true, createdAt: true },
    });

    const breakdown = buildFactorBreakdown(prediction, prediction.factors as unknown as FactorInput[]);

    res.json({
      success: true,
      data: {
        prediction,
        report: {
          breakdown,
          summary: buildSummary(prediction.riskLevel, breakdown),
          suggestions: buildSuggestions(breakdown),
          trend: buildTrend(prediction.riskScore, previous),
          validationNote: MODEL_VALIDATION_NOTE,
        },
      },
    });
  } catch (err) {
    next(err);
  }
}
