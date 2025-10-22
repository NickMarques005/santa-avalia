import { z } from "zod";

export const localSchema = z.object({
  locationName: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
});

export type LocalSchema = z.infer<typeof localSchema>;