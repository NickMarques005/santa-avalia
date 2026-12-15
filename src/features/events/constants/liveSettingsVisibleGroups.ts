import { SETTINGS_VIEWS, SettingsViewType } from "@/features/events/subfeatures/edit/types/settings.view.types";

// Grupos de EventSettings que continuam
// fazendo sentido editar durante in_progress. visibility/roles/registration/
// submissions (prazo de avaliação PRÉ-evento)/formBuilder/feedback ficam de
// fora (risco alto, ou sem efeito prático nesse momento do evento — ver
// EventLiveSettingsInnerContent).
export const LIVE_SETTINGS_VISIBLE_GROUPS: SettingsViewType[] = [
  SETTINGS_VIEWS.EVALUATION,
  SETTINGS_VIEWS.NOTIFICATIONS,
  SETTINGS_VIEWS.COLLABORATION,
  SETTINGS_VIEWS.REPORTS,
];

// Curadoria por CAMPO dentro dos grupos acima — Avaliação e Colaboração entram inteiros, mas Notificações
// não expõe o lembrete de "antes do início" (sem sentido com o evento já rolando). Usado pela busca de
// EventLiveSettingsInnerContent (SettingsSearchView.allowedEntryIds) — precisa espelhar exatamente os
// átomos renderizados em SettingsNotificationsLiveView/SettingsEvaluationView/SettingsCollaborationView,
// já que a busca renderiza o átomo direto.
export const LIVE_SETTINGS_ALLOWED_SEARCH_ENTRY_IDS: string[] = [
  "evaluation.evaluationTimerMinutes",
  "evaluation.anonymous",
  "evaluation.feedbackVisibleToPublic",
  "evaluation.showGradesToPublic",
  "evaluation.resultsVisibleToEvaluators",
  "evaluation.resultMaxScore",
  "evaluation.consolidationMethod",
  "evaluation.outlierThresholdPoints",
  "notifications.notifyRoles",
  "notifications.reminders.endingSoon",
  "notifications.reminders.pendingEvaluations",
  "collaboration.presence",
  "reports.allowEvaluatorSelfReports",
  "reports.appearance.primaryColor",
  "reports.appearance.logoImageId",
];
