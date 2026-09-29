import { DEFAULT_FORM_SETTINGS, FormSettings } from "@/features/form/types/form-settings.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { EventFormBasicFieldsValues } from "@/features/form/constants/eventFormFieldsSchema";
import { FormGlobalSettings } from "@/features/settings/types/formGlobalSettings.types";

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
  globalSettings: FormGlobalSettings | null,
  values: EventFormBasicFieldsValues,
): { theme: { color: FormThemeColor }; settings: Partial<FormSettings> } {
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
        maxScore: globalSettings?.defaultMaxScore ?? DEFAULT_FORM_SETTINGS.evaluation.maxScore,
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
