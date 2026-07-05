import { z } from "zod";

// Enum para visibilidade
export const eventVisibilityEnum = z.enum(["public", "private", "unlisted"]);

// Enum para roles do evento
export const eventRoleEnum = z.enum([
  "organizador",
  "administrador",
  "gerente",
  "avaliador"
]);

// Permissões por role
export const eventRolePermissionsSchema = z.object({
  canEditEvent: z.boolean().optional(),
  canManageMembers: z.boolean().optional(),
  canPublish: z.boolean().optional(),
  canManageSettings: z.boolean().optional(),
  canGrade: z.boolean().optional(),
  canSubmitProject: z.boolean().optional(),
  canModerateChat: z.boolean().optional(),
  canInviteGuests: z.boolean().optional(),
  canViewAnalytics: z.boolean().optional(),
});

// Chat settings
export const eventChatSettingsSchema = z.object({
  enabled: z.boolean().default(false),
  retentionDays: z.number().nullable().optional(),
  moderationEnabled: z.boolean().optional(),
});

// Registration settings
export const eventRegistrationSettingsSchema = z.object({
  enabled: z.boolean().default(false),
  requireApproval: z.boolean().optional(),
  maxParticipants: z.number().nullable().optional(),
  registrationDeadline: z.string().nullable().optional(),
});

// Notification settings
export const eventNotificationSettingsSchema = z.object({
  emailOnRegistration: z.boolean().optional(),
  emailOnProjectSubmission: z.boolean().optional(),
  notifyRoles: z.array(eventRoleEnum).optional(),
  pushEnabled: z.boolean().optional(),
  digestFrequency: z.enum(["immediate", "daily", "weekly"]).optional(),
});

// Analytics settings
export const eventAnalyticsSettingsSchema = z.object({
  enabled: z.boolean().default(false),
});

// Evaluation settings
export const eventEvaluationSettingsSchema = z.object({
  anonymous: z.boolean().optional(),
  multipleRounds: z.number().optional(),
  feedbackVisibleToPublic: z.boolean().optional(),
});

// Submission settings
export const eventSubmissionSettingsSchema = z.object({
  allowEditsAfterDeadline: z.boolean().optional(),
});

// Form builder settings
export const eventFormBuilderSettingsSchema = z.object({
  requiredFields: z.array(z.string()).optional(),
  allowEditsAfterSubmit: z.boolean().optional(),
  maxCollaboratorsPerBuild: z.number().nullable().optional(),
});

// Feedback settings
export const eventFeedbackSettingsSchema = z.object({
  enabled: z.boolean().optional(),
  resultsVisibleToAllEvaluators: z.boolean().optional(),
  allowPublicComments: z.boolean().optional(),
  anonymousFeedback: z.boolean().optional(),
});

// Collaboration settings
export const eventCollaborationSettingsSchema = z.object({
  presenceEnabled: z.boolean().optional(),
  showCursors: z.boolean().optional(),
});

// Security settings
export const eventSecuritySettingsSchema = z.object({
  auditLogEnabled: z.boolean().optional(),
  dataExportEnabled: z.boolean().optional(),
});

export const eventAdvancedSettingsSchema = z.object({
  frozen: z.boolean().optional(),
});

// Full settings schema
export const fullEventSettingsSchema = z.object({
  visibility: eventVisibilityEnum.optional(),
  roles: z.record(eventRoleEnum, eventRolePermissionsSchema).optional(),
  chat: eventChatSettingsSchema.optional(),
  registration: eventRegistrationSettingsSchema.optional(),
  notifications: eventNotificationSettingsSchema.optional(),
  analytics: eventAnalyticsSettingsSchema.optional(),
  evaluation: eventEvaluationSettingsSchema.optional(),
  submissions: eventSubmissionSettingsSchema.optional(),
  formBuilder: eventFormBuilderSettingsSchema.optional(),
  feedback: eventFeedbackSettingsSchema.optional(),
  collaboration: eventCollaborationSettingsSchema.optional(),
  security: eventSecuritySettingsSchema.optional(),
  advanced: eventAdvancedSettingsSchema.optional(),
});

export type FullEventSettingsSchemaType = z.infer<typeof fullEventSettingsSchema>;
export type EventRolePermissionsSchemaType = z.infer<typeof eventRolePermissionsSchema>;
export type EventVisibilitySchemaType = z.infer<typeof eventVisibilityEnum>;
export type EventRoleSchemaType = z.infer<typeof eventRoleEnum>;