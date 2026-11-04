import { z } from "zod";

/* --- project --- */
export const simpleProjectSchema = z.object({
  tempId: z.string(),
  name: z.string(),
  // líder opcional — sem ele o backend cria o projeto com um integrante provisório
  leaderName: z.string().optional(),
});
export type SimpleProjectCreate = z.infer<typeof simpleProjectSchema>;