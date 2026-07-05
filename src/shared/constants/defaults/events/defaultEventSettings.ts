import { EventSettings } from "@/shared/types/features/event/event.settings.types";
import { DefaultEventRolePermissions } from "./defaultEventRolePermissions";

/**
 * Default completo para EventSettings usado ao criar eventos.
 */
export const DefaultEventSettings: EventSettings = {
  visibility: "private",

  roles: DefaultEventRolePermissions,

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

  notifications: {
    emailOnMemberJoined: false,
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
    requiredFields: [],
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
    presenceEnabled: true,
    showCursors: false,
  },
};
