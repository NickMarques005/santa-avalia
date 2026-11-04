import { z } from "zod";
import { FormGlobalSettings } from "@/features/settings/types/formGlobalSettings.types";
import type { EventFormBuilderSettings } from "@/features/events/types/event.settings.types";
import { resolveFormBuilderPrefs } from "@/features/form/helpers/resolveFormBuilderPrefs.helper";

// Campos "básicos" de um form de evento — os únicos editáveis fora do Form
// Builder (título/descrição/tema/visibilidade/3 configs, todos já
// persistidos pelo backend em Form.theme/Form.settings).
export const eventFormThemeColorOptions = [
  "blue",
  "purple",
  "wine",
  "red",
  "orange",
  "white",
  "green",
  "teal",
  "indigo",
  "yellow",
] as const;

export const eventFormBasicFieldsSchema = z.object({
  title: z.string().min(1, "Título obrigatório").max(150, "Máximo de 150 caracteres"),
  description: z.string().max(500, "Máximo de 500 caracteres").optional(),
  themeColor: z.enum(eventFormThemeColorOptions),
  visibility: z.enum(["public", "private", "unlisted"]),
  oneQuestionPerPage: z.boolean(),
  scoringMode: z.enum(["none", "enabled"]),
  requireManualFinalGrade: z.boolean(),
  submissionMode: z.enum(["single", "singleWithRevision", "multiple"]),
});

export type EventFormBasicFieldsValues = z.infer<typeof eventFormBasicFieldsSchema>;

export const DEFAULT_EVENT_FORM_BASIC_FIELDS: EventFormBasicFieldsValues = {
  title: "",
  description: "",
  themeColor: "blue",
  visibility: "private",
  oneQuestionPerPage: false,
  scoringMode: "none",
  requireManualFinalGrade: false,
  submissionMode: "singleWithRevision",
};

/** Aplica as preferências globais do usuário (cor de tema, layout, pontuação,
 * submissão) como default dos campos do painel "Novo formulário" — o
 * usuário ainda pode trocar por formulário, só muda o valor inicial. */
export function buildDefaultEventFormBasicFields(
  personalSettings: FormGlobalSettings | null,
  eventFormBuilder?: EventFormBuilderSettings | null,
): EventFormBasicFieldsValues {
  // Formulário de evento: o que o evento definiu vence a preferência pessoal.
  const globalSettings = resolveFormBuilderPrefs(personalSettings, eventFormBuilder);
  if (!globalSettings) return DEFAULT_EVENT_FORM_BASIC_FIELDS;
  return {
    ...DEFAULT_EVENT_FORM_BASIC_FIELDS,
    // `defaultThemeColor` null = sem preferência global — mantém o default
    // do próprio builder (azul) em vez de forçar uma cor.
    themeColor: globalSettings.defaultThemeColor ?? DEFAULT_EVENT_FORM_BASIC_FIELDS.themeColor,
    oneQuestionPerPage: globalSettings.defaultOneQuestionPerPage,
    scoringMode: globalSettings.defaultScoringMode,
    submissionMode: globalSettings.defaultSubmissionMode,
  };
}
