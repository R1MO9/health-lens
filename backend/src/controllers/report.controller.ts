import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";
import { ApiError } from "../middleware/errorHandler";
import { buildFactorBreakdown, buildSuggestions, buildSummary, buildTrend, MODEL_VALIDATION_NOTE, FactorInput } from "../services/insights";
import { streamPredictionReport } from "../services/pdfReport";

export async function downloadReport(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.userId as string;
    const prediction = await prisma.prediction.findUnique({ where: { id: req.params.id } });

    if (!prediction || prediction.userId !== userId) {
      throw new ApiError(404, "NOT_FOUND", "Prediction not found");
    }

    const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });

    const previous = await prisma.prediction.findFirst({
      where: { userId, module: prediction.module, createdAt: { lt: prediction.createdAt } },
      orderBy: { createdAt: "desc" },
      select: { riskScore: true, createdAt: true },
    });

    const breakdown = buildFactorBreakdown(prediction, prediction.factors as unknown as FactorInput[]);

    streamPredictionReport(res, {
      prediction,
      user: { name: user.name },
      breakdown,
      summary: buildSummary(prediction.riskLevel, breakdown),
      suggestions: buildSuggestions(breakdown),
      trend: buildTrend(prediction.riskScore, previous),
      validationNote: MODEL_VALIDATION_NOTE,
    });
  } catch (err) {
    next(err);
  }
}
