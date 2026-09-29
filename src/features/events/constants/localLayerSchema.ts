import { z } from "zod";

export const localSchema = z.object({
  locationName: z.string().trim().min(1).optional().nullable(),
  address: z.string().trim().min(1).optional().nullable(),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
});

export type LocalSchema = z.infer<typeof localSchema>;
