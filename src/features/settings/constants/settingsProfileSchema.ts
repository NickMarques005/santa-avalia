import { z } from "zod";

export const settingsProfileValidationSchema = z.object({
  name: z
    .string()
    .min(3, "O nome deve ter pelo menos 3 caracteres")
    .max(45, "Nome muito longo"),
});
