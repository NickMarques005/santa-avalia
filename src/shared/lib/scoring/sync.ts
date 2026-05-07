import { ScoringMode } from "@/shared/types/features/form/form-scoring.types";
import { FormSettings } from "@/shared/types/features/form/form-settings.types";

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