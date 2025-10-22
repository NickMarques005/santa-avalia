import { z } from "zod";

/* --- project --- */
export const simpleProjectSchema = z.object({
  tempId: z.string(),
  name: z.string(),
});
export type SimpleProjectCreate = z.infer<typeof simpleProjectSchema>;