import { z } from "zod";

/* --- simple settings (versão do payload de criação) --- */
export const simpleSettingsSchema = z.object({
  visibility: z.enum(["public", "private", "unlisted"]).optional(),
  roles: z
    .record(
      z.object({
        canEditEvent: z.boolean().optional(),
        canManageMembers: z.boolean().optional(),
        canPublish: z.boolean().optional(),
        canManageSettings: z.boolean().optional(),
        canGrade: z.boolean().optional(),
      })
    )
    .optional(),
  chat: z
    .object({
      enabled: z.boolean().optional(),
      retentionDays: z.number().nullable().optional(),
    })
    .optional(),
  registration: z
    .object({
      enabled: z.boolean().optional(),
      requireApproval: z.boolean().optional(),
      maxParticipants: z.number().nullable().optional(),
      registrationDeadline: z.string().nullable().optional(),
    })
    .optional(),
  notifications: z
    .object({
      notifyRoles: z.array(z.string()).optional(), // opcional, ajuste enum se quiser
    })
    .optional(),
});
export type SimpleSettingsCreate = z.infer<typeof simpleSettingsSchema>;
