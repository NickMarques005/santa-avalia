import { useEffect, useRef } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { recalculateAllWeights } from "@/shared/lib/scoring/calculations";
import { getMaxScoreFromSettings } from "@/shared/lib/scoring/sync";

/**
 * Hook para sincronizar automaticamente scoring
 */
export const useBuilderScoringSync = () => {
  const formSettings = useFormBuilderStore((state) => state.settings.settings);
  const sections = useFormBuilderStore((state) => state.sections.sections);
  const updateScoringConfig = useFormBuilderStore((state) => state.updateScoringConfig);
  const setSections = useFormBuilderStore((state) => state.setSections);

  // Ref para rastrear último maxScore processado (previne loops)
  const lastMaxScoreRef = useRef<number | null>(null);

  useEffect(() => {
    const currentMaxScore = getMaxScoreFromSettings(formSettings);

    // Se é a mesma nota máxima, não faz nada
    if (lastMaxScoreRef.current === currentMaxScore) {
      return;
    }

    // Atualiza ref ANTES de processar (previne re-trigger)
    lastMaxScoreRef.current = currentMaxScore;

    // 1. Atualiza scale no config
    updateScoringConfig({
      scale: { min: 0, max: currentMaxScore },
    });

    // 2. Recalcula TODOS os pesos (seções e questões)
    // Mantém os PERCENTUAIS, apenas recalcula maxPoints
    const recalculated = recalculateAllWeights(sections, currentMaxScore);

    // 3. Atualiza seções com pesos recalculados
    // Usa setSections direto (não grava histórico aqui)
    setSections(recalculated);

  }, [formSettings, sections, updateScoringConfig, setSections]);
};