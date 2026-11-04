import type { EventFormBuilderSettings } from "@/features/events/types/event.settings.types";
import type { FormGlobalSettings } from "@/features/settings/types/formGlobalSettings.types";

// Campos que o evento pode definir e que existem nas preferências pessoais. Os demais campos do evento
// (justificativa, nota média, pesos) não têm preferência pessoal: são sementes diretas na criação do formulário.
const OVERRIDABLE_KEYS = [
  "autoVersioningEnabled",
  "defaultQuestionsRequired",
  "defaultScoringMode",
  "defaultMaxScore",
  "defaultSubmissionMode",
  "defaultConfirmationMessage",
] as const satisfies readonly (keyof EventFormBuilderSettings & keyof FormGlobalSettings)[];

export type EventOverridableKey = (typeof OVERRIDABLE_KEYS)[number];

export const isCoveredByEvent = (
  eventFormBuilder: EventFormBuilderSettings | null | undefined,
  key: keyof FormGlobalSettings,
): boolean =>
  (OVERRIDABLE_KEYS as readonly string[]).includes(key) && eventFormBuilder?.[key as EventOverridableKey] != null;

/** Preferência pessoal com o que o evento definiu por cima (campo ausente/null no evento = vale a pessoal). */
export const resolveFormBuilderPrefs = (
  personal: FormGlobalSettings | null,
  eventFormBuilder: EventFormBuilderSettings | null | undefined,
): FormGlobalSettings | null => {
  if (!personal || !eventFormBuilder) return personal;
  const overrides = Object.fromEntries(
    OVERRIDABLE_KEYS.flatMap((key) => (eventFormBuilder[key] == null ? [] : [[key, eventFormBuilder[key]]])),
  );
  return { ...personal, ...overrides };
};
