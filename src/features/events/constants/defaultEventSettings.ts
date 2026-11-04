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
    notifyRoles: ["administrador", "gerente"],
    reminders: {
      beforeStart: true,
      endingSoon: true,
      pendingEvaluations: true,
    },
  },

  evaluation: {
    anonymous: false,
    multipleRounds: 1,
    feedbackVisibleToPublic: false,
    resultsVisibleToEvaluators: false,
  },

  submissions: {
    deadline: null,
    allowEditsAfterDeadline: false,
  },

  // Sem padrão do evento: cada campo ausente = preferência pessoal de quem edita
  formBuilder: {},

  feedback: {
    enabled: false,
    allowPublicComments: false,
    anonymousFeedback: false,
  },

  collaboration: {
    presence: { live: true, edit: true, formBuilder: true },
  },

  reports: {
    allowEvaluatorSelfReports: false,
    appearance: {},
  },
};
