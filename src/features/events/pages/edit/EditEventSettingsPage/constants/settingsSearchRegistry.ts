import React from "react";
import { SettingVisibility } from "../components/SettingsViews/atoms/visibility.atoms";
import {
  SettingChatEnabled,
  SettingChatModeration,
  SettingChatRetention,
} from "../components/SettingsViews/atoms/chat.atoms";
import {
  SettingRegistrationEnabled,
  SettingRegistrationApproval,
  SettingRegistrationMaxParticipants,
  SettingRegistrationDeadline,
} from "../components/SettingsViews/atoms/registration.atoms";
import {
  SettingNotificationEmailRegistration,
  SettingNotificationEmailProjectSubmission,
  SettingNotificationPush,
  SettingNotificationDigestFrequency,
} from "../components/SettingsViews/atoms/notification.atoms";
import {
  SettingEvaluationAnonymous,
  SettingEvaluationFeedbackPublic,
  SettingEvaluationMultipleRounds,
} from "../components/SettingsViews/atoms/evaluation.atoms";
import { SettingSubmissionsEditsAfterDeadline } from "../components/SettingsViews/atoms/submissions.atoms";
import {
  SettingFormBuilderEditsAfterSubmit,
  SettingFormBuilderMaxCollaborators,
  SettingFormBuilderRequiredFields,
} from "../components/SettingsViews/atoms/formBuilder.atoms";
import {
  SettingFeedbackEnabled,
  SettingFeedbackAnonymous,
  SettingFeedbackPublicComments,
  SettingFeedbackResultsVisibleToEvaluators,
} from "../components/SettingsViews/atoms/feedback.atoms";
import {
  SettingCollaborationPresence,
  SettingCollaborationShowCursors,
} from "../components/SettingsViews/atoms/collaboration.atoms";
import {
  SETTINGS_VIEWS,
  SettingsViewType,
} from "@/features/events/types/edit/settings.view.types";
import {
  SettingAdvancedArchiveEvent,
  SettingAdvancedDeleteEvent,
  SettingAdvancedDuplicateEvent,
  SettingAdvancedExportData,
  SettingAdvancedFreezeEvent,
} from "../components/SettingsViews/atoms/advanced.atoms";
import { SettingRolesPermissions } from "../components/SettingsViews/atoms/roles.atoms";

export interface SettingSearchEntry {
  id: string;
  label: string;
  section: string;
  view: SettingsViewType;
  keywords?: string[];
  component: React.ComponentType;
}

export const SETTINGS_SEARCH_REGISTRY: SettingSearchEntry[] = [
  {
    id: "visibility",
    label: "Visibilidade do Evento",
    section: "Visibilidade do Evento",
    view: SETTINGS_VIEWS.VISIBILITY,
    keywords: ["público", "privado", "não listado", "acesso", "link"],
    component: SettingVisibility,
  },
  {
    id: "roles.permissions",
    label: "Permissões por cargo",
    section: "Permissões por Cargo",
    view: SETTINGS_VIEWS.ROLES,
    keywords: [
      "cargo", "permissão", "papel", "role", "organizador",
      "administrador", "gerente", "avaliador", "acesso",
    ],
    component: SettingRolesPermissions,
  },
  {
    id: "chat.enabled",
    label: "Habilitar chat",
    section: "Chat / Comunicação",
    view: SETTINGS_VIEWS.CHAT,
    keywords: ["mensagem", "comunicação", "canal"],
    component: SettingChatEnabled,
  },
  {
    id: "chat.moderationEnabled",
    label: "Moderação de mensagens",
    section: "Chat / Comunicação",
    view: SETTINGS_VIEWS.CHAT,
    keywords: ["moderação", "revisão", "aprovar mensagem"],
    component: SettingChatModeration,
  },
  {
    id: "chat.retentionDays",
    label: "Retenção de mensagens (dias)",
    section: "Chat / Comunicação",
    view: SETTINGS_VIEWS.CHAT,
    keywords: ["armazenamento", "histórico", "expirar", "dias"],
    component: SettingChatRetention,
  },
  {
    id: "registration.enabled",
    label: "Habilitar inscrições",
    section: "Inscrições / Participantes",
    view: SETTINGS_VIEWS.REGISTRATION,
    keywords: ["inscrição", "entrada", "participação", "solicitar"],
    component: SettingRegistrationEnabled,
  },
  {
    id: "registration.requireApproval",
    label: "Exigir aprovação",
    section: "Inscrições / Participantes",
    view: SETTINGS_VIEWS.REGISTRATION,
    keywords: ["aprovação", "pendente", "gerente", "aceitar"],
    component: SettingRegistrationApproval,
  },
  {
    id: "registration.maxParticipants",
    label: "Vagas máximas",
    section: "Inscrições / Participantes",
    view: SETTINGS_VIEWS.REGISTRATION,
    keywords: ["vagas", "limite", "capacidade", "lotação"],
    component: SettingRegistrationMaxParticipants,
  },
  {
    id: "registration.registrationDeadline",
    label: "Prazo de inscrição",
    section: "Inscrições / Participantes",
    view: SETTINGS_VIEWS.REGISTRATION,
    keywords: ["prazo", "data", "deadline", "encerramento"],
    component: SettingRegistrationDeadline,
  },
  {
    id: "notifications.emailOnRegistration",
    label: "Email em nova inscrição",
    section: "Notificações",
    view: SETTINGS_VIEWS.NOTIFICATIONS,
    keywords: ["email", "alerta", "nova inscrição"],
    component: SettingNotificationEmailRegistration,
  },
  {
    id: "notifications.emailOnProjectSubmission",
    label: "Email em submissão de projeto",
    section: "Notificações",
    view: SETTINGS_VIEWS.NOTIFICATIONS,
    keywords: ["email", "projeto", "submissão"],
    component: SettingNotificationEmailProjectSubmission,
  },
  {
    id: "notifications.pushEnabled",
    label: "Notificações push",
    section: "Notificações",
    view: SETTINGS_VIEWS.NOTIFICATIONS,
    keywords: ["push", "mobile", "web", "alerta"],
    component: SettingNotificationPush,
  },
  {
    id: "notifications.digestFrequency",
    label: "Frequência de notificações",
    section: "Notificações",
    view: SETTINGS_VIEWS.NOTIFICATIONS,
    keywords: ["frequência", "imediato", "diário", "semanal", "digest"],
    component: SettingNotificationDigestFrequency,
  },
  {
    id: "evaluation.anonymous",
    label: "Avaliações anônimas",
    section: "Avaliação",
    view: SETTINGS_VIEWS.EVALUATION,
    keywords: ["anônimo", "identidade", "ocultar", "avaliador"],
    component: SettingEvaluationAnonymous,
  },
  {
    id: "evaluation.feedbackVisibleToPublic",
    label: "Feedback público",
    section: "Avaliação",
    view: SETTINGS_VIEWS.EVALUATION,
    keywords: ["feedback", "público", "visível", "resultado"],
    component: SettingEvaluationFeedbackPublic,
  },
  {
    id: "evaluation.multipleRounds",
    label: "Rodadas de avaliação",
    section: "Avaliação",
    view: SETTINGS_VIEWS.EVALUATION,
    keywords: ["rodada", "round", "etapa", "ciclo"],
    component: SettingEvaluationMultipleRounds,
  },
  {
    id: "submissions.allowEditsAfterDeadline",
    label: "Edições após prazo",
    section: "Submissões / Projetos",
    view: SETTINGS_VIEWS.SUBMISSIONS,
    keywords: ["edição", "prazo", "deadline", "projeto", "alterar"],
    component: SettingSubmissionsEditsAfterDeadline,
  },
  {
    id: "formBuilder.allowEditsAfterSubmit",
    label: "Editar após submissão",
    section: "Formulários Personalizados",
    view: SETTINGS_VIEWS.FORM_BUILDER,
    keywords: ["formulário", "edição", "submissão", "alterar"],
    component: SettingFormBuilderEditsAfterSubmit,
  },
  {
    id: "formBuilder.maxCollaboratorsPerBuild",
    label: "Máx. colaboradores por formulário",
    section: "Formulários Personalizados",
    view: SETTINGS_VIEWS.FORM_BUILDER,
    keywords: ["colaborador", "formulário", "limite", "equipe"],
    component: SettingFormBuilderMaxCollaborators,
  },
  {
    id: "formBuilder.requiredFields",
    label: "Campos obrigatórios",
    section: "Formulários Personalizados",
    view: SETTINGS_VIEWS.FORM_BUILDER,
    keywords: ["campo", "obrigatório", "required", "formulário"],
    component: SettingFormBuilderRequiredFields,
  },
  {
    id: "feedback.enabled",
    label: "Habilitar feedback",
    section: "Feedback & Transparência",
    view: SETTINGS_VIEWS.FEEDBACK,
    keywords: ["feedback", "avaliação", "opinião"],
    component: SettingFeedbackEnabled,
  },
  {
    id: "feedback.anonymousFeedback",
    label: "Feedback anônimo",
    section: "Feedback & Transparência",
    view: SETTINGS_VIEWS.FEEDBACK,
    keywords: ["anônimo", "feedback", "identidade"],
    component: SettingFeedbackAnonymous,
  },
  {
    id: "feedback.allowPublicComments",
    label: "Comentários públicos",
    section: "Feedback & Transparência",
    view: SETTINGS_VIEWS.FEEDBACK,
    keywords: ["comentário", "público", "visível"],
    component: SettingFeedbackPublicComments,
  },
  {
    id: "feedback.resultsVisibleToAllEvaluators",
    label: "Resultados visíveis entre avaliadores",
    section: "Feedback & Transparência",
    view: SETTINGS_VIEWS.FEEDBACK,
    keywords: ["resultado", "avaliador", "compartilhar", "visível"],
    component: SettingFeedbackResultsVisibleToEvaluators,
  },
  {
    id: "collaboration.presenceEnabled",
    label: "Mostrar presença online",
    section: "Colaboração em Tempo Real",
    view: SETTINGS_VIEWS.COLLABORATION,
    keywords: ["presença", "online", "status", "ao vivo"],
    component: SettingCollaborationPresence,
  },
  {
    id: "collaboration.showCursors",
    label: "Mostrar cursores",
    section: "Colaboração em Tempo Real",
    view: SETTINGS_VIEWS.COLLABORATION,
    keywords: ["cursor", "colaboração", "edição", "simultâneo"],
    component: SettingCollaborationShowCursors,
  },
  {
    id: "advanced.frozen",
    label: "Congelar evento",
    section: "Configurações Avançadas",
    view: SETTINGS_VIEWS.ADVANCED,
    keywords: ["congelar", "bloquear", "edição", "somente leitura"],
    component: SettingAdvancedFreezeEvent,
  },
  {
    id: "advanced.duplicate",
    label: "Duplicar evento",
    section: "Configurações Avançadas",
    view: SETTINGS_VIEWS.ADVANCED,
    keywords: ["duplicar", "clonar", "copiar", "template"],
    component: SettingAdvancedDuplicateEvent,
  },
  {
    id: "advanced.exportData",
    label: "Exportar dados do evento",
    section: "Configurações Avançadas",
    view: SETTINGS_VIEWS.ADVANCED,
    keywords: ["exportar", "download", "zip", "csv", "json", "dados"],
    component: SettingAdvancedExportData,
  },
  {
    id: "advanced.archive",
    label: "Arquivar evento",
    section: "Configurações Avançadas",
    view: SETTINGS_VIEWS.ADVANCED,
    keywords: ["arquivar", "desativar", "somente leitura", "inativo"],
    component: SettingAdvancedArchiveEvent,
  },
  {
    id: "advanced.delete",
    label: "Excluir evento",
    section: "Configurações Avançadas",
    view: SETTINGS_VIEWS.ADVANCED,
    keywords: ["excluir", "deletar", "remover", "apagar", "permanente"],
    component: SettingAdvancedDeleteEvent,
  },
];
