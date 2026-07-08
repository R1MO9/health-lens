import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().trim().min(1).max(100).optional(),
  age: z.number().int().min(1).max(120).optional(),
  sex: z.enum(["male", "female", "other"]).optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
