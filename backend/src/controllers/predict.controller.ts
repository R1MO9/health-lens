import { Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { getDiabetesPrediction } from "../services/mlClient";
import { PredictInput } from "../validation/predict.schema";
import {
  buildFactorBreakdown,
  buildSuggestions,
  buildSummary,
  buildTrend,
  MODEL_VALIDATION_NOTE,
} from "../services/insights";

export async function createPrediction(
  req: Request<unknown, unknown, PredictInput>,
  res: Response,
  next: NextFunction
) {
  try {
    const input = req.body;
    const userId = req.userId as string;

    const result = await getDiabetesPrediction(input);

    const previous = await prisma.prediction.findFirst({
      where: { userId, module: "diabetes" },
      orderBy: { createdAt: "desc" },
      select: { riskScore: true, createdAt: true },
    });

    const prediction = await prisma.prediction.create({
      data: {
        userId,
        module: "diabetes",
        age: input.age,
        pregnancies: input.pregnancies,
        glucose: input.glucose,
        bloodPressure: input.bloodPressure,
        skinThickness: input.skinThickness,
        insulin: input.insulin,
        bmi: input.bmi,
        diabetesPedigree: input.diabetesPedigree,
        riskScore: result.riskScore,
        riskLevel: result.riskLevel,
        factors: result.factors as unknown as Prisma.InputJsonValue,
      },
    });

    const breakdown = buildFactorBreakdown(input, result.factors);

    res.status(201).json({
      success: true,
      data: {
        prediction,
        report: {
          breakdown,
          summary: buildSummary(result.riskLevel, breakdown),
          suggestions: buildSuggestions(breakdown),
          trend: buildTrend(result.riskScore, previous),
          validationNote: MODEL_VALIDATION_NOTE,
        },
      },
    });
  } catch (err) {
    next(err);
  }
}
