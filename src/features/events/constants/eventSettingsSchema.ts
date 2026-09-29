import { z } from "zod";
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

export const eventRegistrationSettingsSchema = z.object({
  enabled: z.boolean(),
  requireApproval: z.boolean().optional(),
  maxParticipants: z.number().nullable().optional(),
  registrationDeadline: z.string().nullable().optional(),
  allowDirectAdd: z.boolean().optional(),
});

export const eventNotificationSettingsSchema = z.object({
  emailOnMemberJoined: z.boolean().optional(),
  emailOnProjectFinalized: z.boolean().optional(),
  notifyRoles: z.array(eventRoleEnum).optional(),
  pushEnabled: z.boolean().optional(),
  digestFrequency: z.enum(["immediate", "daily", "weekly"]).optional(),
});

export const eventEvaluationSettingsSchema = z.object({
  anonymous: z.boolean().optional(),
  multipleRounds: z.number().int().positive().optional(),
  feedbackVisibleToPublic: z.boolean().optional(),
});

export const eventSubmissionSettingsSchema = z.object({
  deadline: z.string().nullable().optional(),
  allowEditsAfterDeadline: z.boolean().optional(),
});

export const eventFormBuilderSettingsSchema = z.object({
  requiredFields: z.array(z.string()).optional(),
  allowEditsAfterSubmit: z.boolean().optional(),
  maxCollaboratorsPerBuild: z.number().int().positive().optional(),
});

export const eventFeedbackSettingsSchema = z.object({
  enabled: z.boolean().optional(),
  resultsVisibleToAllEvaluators: z.boolean().optional(),
  allowPublicComments: z.boolean().optional(),
  anonymousFeedback: z.boolean().optional(),
});

export const eventCollaborationSettingsSchema = z.object({
  presenceEnabled: z.boolean().optional(),
  showCursors: z.boolean().optional(),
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
});

export type EventSettingsSchemaType = z.infer<typeof eventSettingsSchema>;
export type EventRolePermissionsSchemaType = z.infer<typeof eventRolePermissionsSchema>;
export type EventVisibilitySchemaType = z.infer<typeof eventVisibilityEnum>;
export type EventRoleSchemaType = z.infer<typeof eventRoleEnum>;
