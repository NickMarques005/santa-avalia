import { z } from "zod";

/* --- discipline --- */
export const disciplineCreateSchema = z.object({
  id: z.string(), // pode vir com id temporário ou id do template
  name: z.string(),
  description: z.string().optional(),
  isTemplate: z.boolean().optional(),
});
export type DisciplineCreate = z.infer<typeof disciplineCreateSchema>;