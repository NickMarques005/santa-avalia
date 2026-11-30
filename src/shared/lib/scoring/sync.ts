import { ScoringMode, FormScoringConfig } from "@/shared/types/form/form-scoring.types";
import { FormSettings } from "@/shared/types/form/form-settings.types";
import { Form } from "@/shared/types/form/form.types";

/**
 * Verifica se scoring está habilitado baseado no scoringMode
 */
export const isScoringEnabled = (scoringMode: ScoringMode): boolean => {
  return scoringMode !== "none";
};

/**
 * Obtém maxScore de formSettings
 */
export const getMaxScoreFromSettings = (settings: FormSettings): number => {
  return settings.evaluation.maxScore;
};

/**
 * Obtém scoringMode de formSettings
 */
export const getScoringModeFromSettings = (settings: FormSettings): ScoringMode => {
  return settings.evaluation.scoringMode;
};

/**
 * Atualiza scale quando maxScore muda
 */
export const syncScaleWithMaxScore = (maxScore: number) => {
  return {
    min: 0,
    max: maxScore,
  };
};

/**
 * Sincronização completa de scoring baseado em settings
 */
export const syncScoringWithSettings = (settings: FormSettings) => {
  const scoringMode = getScoringModeFromSettings(settings);
  const maxScore = getMaxScoreFromSettings(settings);
  const enabled = isScoringEnabled(scoringMode);

  return {
    enabled,
    maxScore,
    scoringMode,
    scale: syncScaleWithMaxScore(maxScore),
  };
};

/**
 * Junta ao snapshot de `Form` o scoring que o builder edita de fato (`settings.evaluation.scoringMode` e
 * `scoring.config`) antes de validar. `form.scoring.enabled`/`maxScore` só é preenchido na carga
 * (`setFormData`) e as actions do builder não o atualizam; sem este merge a validação leria valores velhos.
 */
export const withEffectiveScoring = (
  form: Form,
  settings: FormSettings,
  scoringConfig: FormScoringConfig,
): Form => {
  const { enabled, maxScore, scale } = syncScoringWithSettings(settings);

  return {
    ...form,
    scoring: {
      ...scoringConfig,
      enabled,
      maxScore,
      scale,
    },
  };
};