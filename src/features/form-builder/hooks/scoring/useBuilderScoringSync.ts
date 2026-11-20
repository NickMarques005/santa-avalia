import { useEffect, useRef } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { syncSectionsWeightUpdatedToYDoc } from "@/app/stores/form-builder/middlewares/yjsSync.middleware";
import { recalculateAllWeights } from "@/shared/lib/scoring/calculations";
import { getMaxScoreFromSettings } from "@/shared/lib/scoring/sync";
import { reconcileSectionsScoringDependents } from "@/shared/lib/scoring/rescale";
import { reconcileScoringAfterStructureChange } from "@/shared/lib/scoring/distribution";

/**
 * Hook para sincronizar automaticamente scoring
 */
export const useBuilderScoringSync = () => {
  const formId = useFormBuilderStore((state) => state.formData?.id);
  const formSettings = useFormBuilderStore((state) => state.settings.settings);
  const sections = useFormBuilderStore((state) => state.sections.sections);
  const currentScale = useFormBuilderStore((state) => state.scoring.config.scale);
  const updateScoringConfig = useFormBuilderStore((state) => state.updateScoringConfig);
  const setSections = useFormBuilderStore((state) => state.setSections);

  // Self-heal: corrige rubricas/pesos de opções/grid que ficaram fora de
  // sincronia com o maxPoints da questão (dados salvos antes do rescale
  // automático existir, ou de algum caminho que ainda não recalcula os
  // dependentes). Roda só uma vez por formulário carregado, não a cada
  // edição — reconciliação é idempotente mas não precisa rodar em toda
  // mudança de `sections`.
  const reconciledFormIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!formId || reconciledFormIdRef.current === formId) return;
    reconciledFormIdRef.current = formId;

    // Pesos que não fecham (perguntas ≠ 100% da seção, seções ≠ 100% do form, pergunta pontuada em seção sem peso) —
    // drafts gravados antes do reequilíbrio automático das mudanças de estrutura.
    const balanced = reconcileScoringAfterStructureChange(sections, sections, getMaxScoreFromSettings(formSettings));
    const { sections: reconciled, changed } = reconcileSectionsScoringDependents(balanced);

    if (!changed && balanced === sections) return;

    setSections(reconciled);
    syncSectionsWeightUpdatedToYDoc(
      useFormBuilderStore.getState(),
      reconciled.map((s) => s.id),
    );
  }, [formId, formSettings, sections, setSections]);

  // Ref pra não reprocessar o mesmo maxScore em renders seguidos — só
  // inicializado depois do primeiro efeito (ver abaixo), nunca com `null`
  // fixo: comparar contra `null` no mount fazia esse hook SEMPRE considerar
  // a nota máxima como "mudada" ao montar (mesmo com o form recém-carregado
  // já consistente), gravando um `update_scoring_config` fantasma no
  // histórico e marcando "não salvo" sem nenhuma edição real do usuário.
  const lastMaxScoreRef = useRef<number | null>(null);

  useEffect(() => {
    const currentMaxScore = getMaxScoreFromSettings(formSettings);

    if (lastMaxScoreRef.current === currentMaxScore) {
      return;
    }
    lastMaxScoreRef.current = currentMaxScore;

    // Já está consistente com o que o form carregado/persistido tem — nada
    // pra sincronizar (mount, ou settings mudou mas o maxScore efetivo não).
    if (currentScale.max === currentMaxScore) {
      return;
    }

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
    // `setSections` não sincroniza pro Y.Doc sozinho (mesmo motivo de
    // `scoring.slice.ts`) — sem isso, forms `type:"event"` divergiam
    // localmente do doc compartilhado após um recálculo de nota máxima.
    syncSectionsWeightUpdatedToYDoc(
      useFormBuilderStore.getState(),
      recalculated.map((s) => s.id),
    );

  }, [formSettings, sections, currentScale, updateScoringConfig, setSections]);
};