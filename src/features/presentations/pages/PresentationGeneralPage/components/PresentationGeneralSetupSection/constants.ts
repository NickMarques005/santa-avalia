import type { PresentationSetupLevel, PresentationSetupStepId } from "@/features/presentations/helpers/presentationSetup";

export const LEVEL_LABEL: Record<PresentationSetupLevel, string> = {
  required: "Obrigatório",
  recommended: "Recomendado",
  optional: "Opcional",
};

// Rótulo do botão de uma etapa ainda não feita.
export const STEP_ACTION: Record<PresentationSetupStepId, string> = {
  projects: "Adicionar",
  forms: "Vincular",
  evaluators: "Adicionar",
  period: "Definir",
};
