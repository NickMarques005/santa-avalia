import { ScoringMode, FormScoringConfig } from "@/features/form/types/form-scoring.types";
import { FormSettings } from "@/features/form/types/form-settings.types";
import { Form } from "@/features/form/types/form.types";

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
 * Mescla o scoring "vivo" (settings.evaluation.scoringMode + scoring.config,
 * as duas fontes que o usuário realmente edita no builder) no snapshot de
 * `Form` antes de validar. `form.scoring.enabled`/`maxScore` só é populado
 * na carga inicial (`setFormData`) e nunca é reescrito pelas actions do
 * builder — sem este merge, `validateFormScoring`/`validateFormForPublish`
 * sempre leem o valor desatualizado e acusam "pontuação não está ativa"
 * mesmo com `scoringMode:"enabled"` e critérios/pesos já configurados.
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