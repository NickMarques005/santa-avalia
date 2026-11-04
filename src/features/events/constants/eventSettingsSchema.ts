import { z } from "zod";
import { isValid, parseISO } from "date-fns";
import { EVENT_PERMISSION_PRESETS } from "@/features/events/types/event.permissions.types";

export const eventVisibilityEnum = z.enum(["public", "internal", "unlisted", "private"]);

export const eventPermissionPresetEnum = z.enum(EVENT_PERMISSION_PRESETS);

export const eventRoleEnum = z.enum([
  "organizador",
  "administrador",
  "gerente",
  "avaliador",
]);

// canEditEvent/canManageMembers obrigatórios — qualquer role incluída no PATCH de
// "roles" precisa desses dois campos explícitos.
export const eventRolePermissionsSchema = z.object({
  canEditEvent: z.boolean(),
  canManageMembers: z.boolean(),
  canPublish: z.boolean().optional(),
  canManageSettings: z.boolean().optional(),
  canGrade: z.boolean().optional(),
  canManageResources: z.boolean().optional(),
  canInviteGuests: z.boolean().optional(),
  canViewActivities: z.boolean().optional(),
  canExportData: z.boolean().optional(),
});

export const eventRolePermissionsMapSchema = z.record(
  eventRoleEnum,
  eventRolePermissionsSchema,
);

export const eventDisplaySettingsSchema = z.object({
  showProjects: z.boolean().optional(),
  showDisciplines: z.boolean().optional(),
  showMembers: z.boolean().optional(),
});

// Prazo em data (yyyy-MM-dd, o que o seletor envia) — o backend também recusa texto qualquer.
export const deadlineSchema = z
  .string()
  .refine((value) => isValid(parseISO(value)), "Data inválida.")
  .nullable()
  .optional();

export const eventRegistrationSettingsSchema = z.object({
  enabled: z.boolean(),
  requireApproval: z.boolean().optional(),
  maxParticipants: z.number().int().min(1).nullable().optional(),
  registrationDeadline: deadlineSchema,
  allowDirectAdd: z.boolean().optional(),
});

export const eventNotificationSettingsSchema = z.object({
  notifyRoles: z.array(eventRoleEnum).optional(),
  reminders: z
    .object({
      beforeStart: z.boolean().optional(),
      endingSoon: z.boolean().optional(),
      pendingEvaluations: z.boolean().optional(),
    })
    .optional(),
});

export const eventEvaluationSettingsSchema = z.object({
  anonymous: z.boolean().optional(),
  multipleRounds: z.number().int().positive().optional(),
  feedbackVisibleToPublic: z.boolean().optional(),
  sessionMode: z.enum(["assigned", "free"]).optional(),
  consolidationMethod: z.enum(["simpleMean", "weightedMean"]).optional(),
  outlierThresholdPoints: z.number().positive().nullable().optional(),
  resultsVisibleToEvaluators: z.boolean().optional(),
});

export const eventSubmissionSettingsSchema = z.object({
  deadline: deadlineSchema,
  allowEditsAfterDeadline: z.boolean().optional(),
});

export const eventFormBuilderSettingsSchema = z.object({
  autoVersioningEnabled: z.boolean().nullable().optional(),
  defaultQuestionsRequired: z.boolean().nullable().optional(),
  defaultScoringMode: z.enum(["none", "enabled"]).nullable().optional(),
  defaultMaxScore: z.number().min(1).max(1000).nullable().optional(),
  defaultSubmissionMode: z.enum(["single", "singleWithRevision", "multiple"]).nullable().optional(),
  defaultConfirmationMessage: z.string().max(500).nullable().optional(),
  requireJustificationBelowAverage: z.boolean().nullable().optional(),
  defaultAverageScore: z.number().min(0).max(1000).nullable().optional(),
  showWeightsToEvaluator: z.boolean().nullable().optional(),
  allowGeneralComment: z.boolean().nullable().optional(),
});

export const eventFeedbackSettingsSchema = z.object({
  enabled: z.boolean().optional(),
  allowPublicComments: z.boolean().optional(),
  anonymousFeedback: z.boolean().optional(),
});

export const eventCollaborationSettingsSchema = z.object({
  presence: z
    .object({
      live: z.boolean().optional(),
      edit: z.boolean().optional(),
      formBuilder: z.boolean().optional(),
    })
    .optional(),
});

export const eventReportsSettingsSchema = z.object({
  allowEvaluatorSelfReports: z.boolean().optional(),
  appearance: z
    .object({
      // null = voltar ao padrão. Mesmas regras do backend (cor #RRGGBB; logo = id do asset enviado).
      primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use uma cor no formato #RRGGBB.").nullable().optional(),
      logoImageId: z.string().max(300).nullable().optional(),
      showLogo: z.boolean().nullable().optional(),
    })
    .optional(),
});

export const eventSettingsSchema = z.object({
  visibility: eventVisibilityEnum.optional(),
  permissionPreset: eventPermissionPresetEnum.optional(),
  roles: eventRolePermissionsMapSchema.optional(),
  display: eventDisplaySettingsSchema.optional(),
  registration: eventRegistrationSettingsSchema.optional(),
  notifications: eventNotificationSettingsSchema.optional(),
  evaluation: eventEvaluationSettingsSchema.optional(),
  submissions: eventSubmissionSettingsSchema.optional(),
  formBuilder: eventFormBuilderSettingsSchema.optional(),
  feedback: eventFeedbackSettingsSchema.optional(),
  collaboration: eventCollaborationSettingsSchema.optional(),
  reports: eventReportsSettingsSchema.optional(),
});

export type EventSettingsSchemaType = z.infer<typeof eventSettingsSchema>;
export type EventRolePermissionsSchemaType = z.infer<typeof eventRolePermissionsSchema>;
export type EventVisibilitySchemaType = z.infer<typeof eventVisibilityEnum>;
export type EventRoleSchemaType = z.infer<typeof eventRoleEnum>;
