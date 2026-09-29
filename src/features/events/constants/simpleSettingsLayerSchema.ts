import { z } from "zod";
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
      maxParticipants: z.number().positive().nullable().optional(),
      // data limite para entrada de membros (null = sem prazo)
      registrationDeadline: z.string().nullable().optional(),
    })
    .optional(),

  // notificações operacionais para a equipe organizadora
  notifications: z
    .object({
      // email para notifyRoles quando um novo membro entra no evento
      emailOnMemberJoined: z.boolean().optional(),
      // email para notifyRoles quando um projeto é finalizado (todas as avaliações concluídas)
      emailOnProjectFinalized: z.boolean().optional(),
      // papéis que recebem os emails operacionais acima
      notifyRoles: z.array(eventRoleSchema).optional(),
    })
    .optional(),
});

export type SimpleSettingsCreate = z.infer<typeof simpleSettingsSchema>;
