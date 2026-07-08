import axios from "axios";
import { ApiError } from "../middleware/errorHandler";
import { PredictInput } from "../validation/predict.schema";

const mlClient = axios.create({
  baseURL: process.env.ML_SERVICE_URL || "http://localhost:8000",
  timeout: 10_000,
});

export interface Factor {
  feature: string;
  impact: number;
}

export interface MlPredictResponse {
  riskScore: number;
  riskLevel: "Low" | "Medium" | "High";
  factors: Factor[];
}

// Field names/casing here match the ml-service's Pydantic model, which is
// intentionally different from the backend's camelCase Prisma fields.
// `/predict/diabetes` is namespaced per-disease so a future module (e.g.
// heart disease) is an additive route, not a rewrite of this client.
export async function getDiabetesPrediction(input: PredictInput): Promise<MlPredictResponse> {
  try {
    const { data } = await mlClient.post<MlPredictResponse>("/predict/diabetes", {
      Pregnancies: input.pregnancies,
      Glucose: input.glucose,
      BloodPressure: input.bloodPressure,
      SkinThickness: input.skinThickness,
      Insulin: input.insulin,
      BMI: input.bmi,
      DiabetesPedigreeFunction: input.diabetesPedigree,
      Age: input.age,
    });
    return data;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      throw new ApiError(
        502,
        "ML_SERVICE_ERROR",
        `Prediction service unavailable: ${err.message}`
      );
    }
    throw err;
  }
}
