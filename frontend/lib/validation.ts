import { z } from "zod";

// Mirrors backend/src/validation/predict.schema.ts so client-side errors
// surface before a round trip to the API.
export const predictFormSchema = z.object({
  age: z.coerce.number().int().min(1).max(120),
  pregnancies: z.coerce.number().int().min(0).max(20),
  glucose: z.coerce.number().min(0).max(300),
  bloodPressure: z.coerce.number().min(0).max(200),
  skinThickness: z.coerce.number().min(0).max(100),
  insulin: z.coerce.number().min(0).max(900),
  bmi: z.coerce.number().min(0).max(70),
  diabetesPedigree: z.coerce.number().min(0).max(3),
});

export type PredictFormValues = z.infer<typeof predictFormSchema>;
