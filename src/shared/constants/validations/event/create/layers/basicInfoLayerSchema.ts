import { z } from "zod";

export const basicInfoSchema = z.object({
  name: z.string().min(3, "Nome muito curto"),
  shortDescription: z.string().max(160, "Máx 160 caracteres").optional().nullable(),
  imageUrl: z.string().url().optional().nullable(),
});

export type BasicInfoSchema = z.infer<typeof basicInfoSchema>;