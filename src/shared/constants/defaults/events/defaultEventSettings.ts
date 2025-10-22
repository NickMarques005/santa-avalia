import { EventSettings } from "@/shared/types/features/event/event.settings.types";
import { DefaultEventRolePermissions } from "./defaultEventRolePermissions";

/**
 * Default completo para EventSettings usado ao criar eventos.
 */
export const DefaultEventSettings: EventSettings = {
  visibility: "private",

  roles: DefaultEventRolePermissions,

  // chat defaults: desligado por padrão
  chat: {
    enabled: false,
    retentionDays: 30,
    moderationEnabled: false,
  },

  registration: {
    enabled: false,
    requireApproval: false,
    maxParticipants: null,
    registrationDeadline: null,
  },

  // notifications defaults
  notifications: {
    emailOnRegistration: false,
    emailOnProjectSubmission: true,
    notifyRoles: [],
    pushEnabled: false,
    digestFrequency: "daily",
  },

  evaluation: {
    anonymous: false,
    multipleRounds: 1,
    feedbackVisibleToPublic: false,
  },

  submissions: {
    allowEditsAfterDeadline: false,
  },

  formBuilder: {
    requiredFields: ["grade", "comment"],
    allowEditsAfterSubmit: false,
    maxCollaboratorsPerBuild: 3,
  },

  feedback: {
    enabled: false,
    resultsVisibleToAllEvaluators: false,
    allowPublicComments: false,
    anonymousFeedback: false,
  },

  collaboration: {
    presenceEnabled: false,
    showCursors: false,
  },
};
