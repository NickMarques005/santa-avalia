import { z } from "zod";

export const membersCreateSchema = z.object({
  organizerIds: z.array(z.string()).optional().default([]),
  memberIds: z.array(z.string()).optional().default([]),
});

export type MembersCreate = z.infer<typeof membersCreateSchema>;
