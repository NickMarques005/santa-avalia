import { EventSettings } from "@/features/events/types/event.settings.types";
import { DefaultEventRolePermissions } from "./defaultEventRolePermissions";

/**
 * Default completo para EventSettings usado ao criar eventos.
 */
export const DefaultEventSettings: EventSettings = {
  visibility: "private",

  permissionPreset: "default",

  roles: DefaultEventRolePermissions,

  display: {
    showProjects: true,
    showDisciplines: true,
    showMembers: true,
  },

  registration: {
    enabled: false,
    requireApproval: false,
    maxParticipants: null,
    registrationDeadline: null,
    allowDirectAdd: false,
  },

  notifications: {
    emailOnMemberJoined: false,
    emailOnProjectFinalized: true,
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
    deadline: null,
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

  reports: {
    allowEvaluatorSelfReports: false,
    appearance: {},
  },
};
