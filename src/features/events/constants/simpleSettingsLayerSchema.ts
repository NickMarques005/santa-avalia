import { z } from "zod";
import { deadlineSchema } from "./eventSettingsSchema";
import { EVENT_PERMISSION_PRESETS } from "@/features/events/types/event.permissions.types";

const eventRoleSchema = z.enum([
  "organizador",
  "administrador",
  "avaliador",
  "gerente",
]);

const permissionPresetSchema = z.enum(EVENT_PERMISSION_PRESETS);

export const simpleSettingsSchema = z.object({
  // visibilidade do evento
  visibility: z.enum(["public", "private", "unlisted"]).optional(),

  // preset de permissões — expandido pelo backend em EventRolePermissionsMap
  permissionPreset: permissionPresetSchema.optional(),

  // entrada de membros (entry_request / entry_invite)
  registration: z
    .object({
      // habilita solicitações de entrada (entry_request)
      // false em eventos private = apenas entry_invite funciona
      enabled: z.boolean().optional(),
      // organizador aprova cada solicitação manualmente
      requireApproval: z.boolean().optional(),
      // limite máximo de membros (null = sem limite)
      maxParticipants: z.number().int().min(1).nullable().optional(),
      // data limite para entrada de membros (null = sem prazo)
      registrationDeadline: deadlineSchema,
    })
    .optional(),

  // avisos automáticos do evento (o canal é decidido por usuário)
  notifications: z
    .object({
      // cargos que, além dos organizadores, recebem os avisos de gestão
      notifyRoles: z.array(eventRoleSchema).optional(),
      reminders: z
        .object({
          beforeStart: z.boolean().optional(),
          endingSoon: z.boolean().optional(),
          pendingEvaluations: z.boolean().optional(),
        })
        .optional(),
    })
    .optional(),
});

export type SimpleSettingsCreate = z.infer<typeof simpleSettingsSchema>;
