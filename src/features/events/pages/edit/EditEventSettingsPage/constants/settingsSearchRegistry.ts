import React from "react";
import { SettingVisibility } from "../components/SettingsViews/atoms/visibility.atoms";
import {
  SettingRegistrationEnabled,
  SettingRegistrationApproval,
  SettingRegistrationMaxParticipants,
  SettingRegistrationDeadline,
  SettingRegistrationAllowDirectAdd,
} from "../components/SettingsViews/atoms/registration.atoms";
import {
  SettingNotificationEmailMemberJoined,
  SettingNotificationEmailProjectFinalized,
  SettingNotificationPush,
  SettingNotificationDigestFrequency,
} from "../components/SettingsViews/atoms/notification.atoms";
import {
  SettingEvaluationAnonymous,
  SettingEvaluationFeedbackPublic,
  SettingEvaluationMultipleRounds,
} from "../components/SettingsViews/atoms/evaluation.atoms";
import {
  SettingSubmissionsDeadline,
  SettingSubmissionsEditsAfterDeadline,
} from "../components/SettingsViews/atoms/submissions.atoms";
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
  SettingReportsAllowEvaluatorSelfReports,
  SettingReportsPrimaryColor,
  SettingReportsLogoUrl,
} from "../components/SettingsViews/atoms/reports.atoms";
import {
  SETTINGS_VIEWS,
  SettingsViewType,
} from "@/features/events/types/edit/settings.view.types";
import { SettingAdvancedExportData } from "../components/SettingsViews/atoms/advanced.atoms";
import { SettingRolesPermissions } from "../components/SettingsViews/atoms/roles.atoms";
import {
  SettingDisplayShowProjects,
  SettingDisplayShowDisciplines,
  SettingDisplayShowMembers,
} from "../components/SettingsViews/atoms/display.atoms";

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
    id: "display.showProjects",
    label: "Exibir projetos",
    section: "Exibição Pública",
    view: SETTINGS_VIEWS.DISPLAY,
    keywords: ["projetos", "exibir", "página pública", "vitrine"],
    component: SettingDisplayShowProjects,
  },
  {
    id: "display.showDisciplines",
    label: "Exibir disciplinas",
    section: "Exibição Pública",
    view: SETTINGS_VIEWS.DISPLAY,
    keywords: ["disciplinas", "exibir", "página pública"],
    component: SettingDisplayShowDisciplines,
  },
  {
    id: "display.showMembers",
    label: "Exibir membros",
    section: "Exibição Pública",
    view: SETTINGS_VIEWS.DISPLAY,
    keywords: ["membros", "exibir", "página pública", "participantes"],
    component: SettingDisplayShowMembers,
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
    id: "registration.allowDirectAdd",
    label: "Adicionar membros diretamente",
    section: "Inscrições / Participantes",
    view: SETTINGS_VIEWS.REGISTRATION,
    keywords: ["adicionar", "direto", "membro", "convite", "sem aceite"],
    component: SettingRegistrationAllowDirectAdd,
  },
  {
    id: "notifications.emailOnMemberJoined",
    label: "Email em nova entrada",
    section: "Notificações",
    view: SETTINGS_VIEWS.NOTIFICATIONS,
    keywords: ["email", "alerta", "nova entrada", "membro"],
    component: SettingNotificationEmailMemberJoined,
  },
  {
    id: "notifications.emailOnProjectFinalized",
    label: "Email ao finalizar projeto",
    section: "Notificações",
    view: SETTINGS_VIEWS.NOTIFICATIONS,
    keywords: ["email", "projeto", "finalizado", "avaliação concluída"],
    component: SettingNotificationEmailProjectFinalized,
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
    id: "submissions.deadline",
    label: "Prazo de avaliação do projeto",
    section: "Projetos e Prazo de Avaliação",
    view: SETTINGS_VIEWS.SUBMISSIONS,
    keywords: ["prazo", "data", "deadline", "avaliação", "projeto"],
    component: SettingSubmissionsDeadline,
  },
  {
    id: "submissions.allowEditsAfterDeadline",
    label: "Editar projeto após o prazo",
    section: "Projetos e Prazo de Avaliação",
    view: SETTINGS_VIEWS.SUBMISSIONS,
    keywords: ["edição", "prazo", "deadline", "projeto", "alterar", "dados do projeto"],
    component: SettingSubmissionsEditsAfterDeadline,
  },
  {
    id: "formBuilder.allowEditsAfterSubmit",
    label: "Editar após submissão",
    section: "Formulários Personalizados",
    view: SETTINGS_VIEWS.FORM_BUILDER,
    keywords: ["formulário", "edição", "avaliação", "avaliador", "reabrir", "nota"],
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
    id: "advanced.exportData",
    label: "Exportar dados do evento",
    section: "Configurações Avançadas",
    view: SETTINGS_VIEWS.ADVANCED,
    keywords: ["exportar", "download", "zip", "csv", "json", "dados"],
    component: SettingAdvancedExportData,
  },
  {
    id: "reports.allowEvaluatorSelfReports",
    label: "Avaliadores podem gerar o próprio relatório",
    section: "Relatórios",
    view: SETTINGS_VIEWS.REPORTS,
    keywords: ["relatório", "avaliador", "efêmero", "geração restrita"],
    component: SettingReportsAllowEvaluatorSelfReports,
  },
  {
    id: "reports.appearance.primaryColor",
    label: "Cor principal dos relatórios",
    section: "Relatórios",
    view: SETTINGS_VIEWS.REPORTS,
    keywords: ["relatório", "cor", "tema", "aparência"],
    component: SettingReportsPrimaryColor,
  },
  {
    id: "reports.appearance.logoUrl",
    label: "Logo dos relatórios",
    section: "Relatórios",
    view: SETTINGS_VIEWS.REPORTS,
    keywords: ["relatório", "logo", "marca", "aparência"],
    component: SettingReportsLogoUrl,
  },
];
