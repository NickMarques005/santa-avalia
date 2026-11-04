import { DEFAULT_FORM_SETTINGS, FormSettings } from "@/features/form/types/form-settings.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { EventFormBasicFieldsValues } from "@/features/form/constants/eventFormFieldsSchema";
import { FormGlobalSettings } from "@/features/settings/types/formGlobalSettings.types";
import type { EventFormBuilderSettings } from "@/features/events/types/event.settings.types";
import { resolveFormBuilderPrefs } from "@/features/form/helpers/resolveFormBuilderPrefs.helper";

/**
 * Monta `theme`/`settings` pro payload de criação de formulário novo
 * (`CreateStandaloneFormDto`/`CreateEventFormDto`) — usa as preferências
 * globais do usuário (`FormGlobalSettings`) como base pros campos que não
 * têm campo próprio no painel de criação (numeração de perguntas, nota
 * máxima, mensagem de confirmação, notificação), e os valores escolhidos no
 * painel (`values`) pros campos que o usuário pode ajustar por formulário
 * (tema, layout, modo de pontuação, modo de submissão). Sem preferências
 * carregadas ainda, cai pros defaults estáticos de sempre.
 */
export function buildNewFormCreationPayload(
  personalSettings: FormGlobalSettings | null,
  values: EventFormBasicFieldsValues,
  // Só em formulário de evento: o que o evento definiu vence a preferência pessoal.
  eventFormBuilder?: EventFormBuilderSettings | null,
): { theme: { color: FormThemeColor }; settings: Partial<FormSettings> } {
  const globalSettings = resolveFormBuilderPrefs(personalSettings, eventFormBuilder);
  const maxScore = globalSettings?.defaultMaxScore ?? DEFAULT_FORM_SETTINGS.evaluation.maxScore;
  const requireJustification = eventFormBuilder?.requireJustificationBelowAverage;
  const showWeights = eventFormBuilder?.showWeightsToEvaluator;
  const allowComment = eventFormBuilder?.allowGeneralComment;
  return {
    theme: { color: values.themeColor },
    settings: {
      visibility: values.visibility,
      experience: {
        ...DEFAULT_FORM_SETTINGS.experience,
        showQuestionNumbers:
          globalSettings?.defaultShowQuestionNumbers ?? DEFAULT_FORM_SETTINGS.experience.showQuestionNumbers,
        oneQuestionPerPage: values.oneQuestionPerPage,
      },
      evaluation: {
        ...DEFAULT_FORM_SETTINGS.evaluation,
        scoringMode: values.scoringMode,
        requireManualFinalGrade: values.scoringMode === "none" && values.requireManualFinalGrade,
        maxScore,
        // Sementes do evento sem preferência pessoal equivalente (ausente/null = padrão do formulário).
        ...(requireJustification != null && {
          requireJustificationBelowAverage: requireJustification,
          ...(requireJustification && {
            setAverageScore: true,
            averageScore: Math.min(eventFormBuilder?.defaultAverageScore ?? maxScore / 2, maxScore),
          }),
        }),
        ...(showWeights != null && { showWeightsToEvaluator: showWeights }),
        ...(allowComment != null && { allowGeneralComment: allowComment }),
      },
      submission: {
        ...DEFAULT_FORM_SETTINGS.submission,
        mode: values.submissionMode,
        confirmationMessage:
          globalSettings?.defaultConfirmationMessage ?? DEFAULT_FORM_SETTINGS.submission.confirmationMessage,
      },
      notifications: {
        ...DEFAULT_FORM_SETTINGS.notifications,
        notifyOnSubmission:
          globalSettings?.defaultNotifyOnSubmission ?? DEFAULT_FORM_SETTINGS.notifications.notifyOnSubmission,
      },
    },
  };
}
