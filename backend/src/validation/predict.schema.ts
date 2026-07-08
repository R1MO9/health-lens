import { z } from "zod";

export const predictSchema = z.object({
  age: z.number().int().min(1).max(120),
  pregnancies: z.number().int().min(0).max(20),
  glucose: z.number().min(0).max(300),
  bloodPressure: z.number().min(0).max(200),
  skinThickness: z.number().min(0).max(100),
  insulin: z.number().min(0).max(900),
  bmi: z.number().min(0).max(70),
  diabetesPedigree: z.number().min(0).max(3),
});

export type PredictInput = z.infer<typeof predictSchema>;
