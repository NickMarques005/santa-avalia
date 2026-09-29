import { useMemo } from "react";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { useAppFormShuffleSeed } from "@/shared/hooks/app-form/useAppFormShuffleSeed";
import { useResponseFormFeatures } from "@/shared/hooks/app-form/useResponseFormFeatures";
import { ResponseFormProviderGroup } from "@/app/contexts/local/response-form/ResponseFormProviderGroup/ResponseFormProviderGroup";
import { usePreviewAutoSaveManager } from "../../hooks/saving/usePreviewAutoSaveManager";
import { usePreviewInitializeUnsavedData } from "../../hooks/saving/usePreviewInitializeUnsavedData";
import { DEFAULT_FORM_SETTINGS } from "@/features/form/types/form-settings.types";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { syncScoringWithSettings } from "@/shared/lib/scoring/sync";
import PreviewPanelsGroup from "../PreviewPanelsGroup";
import { ResponseFormHandlerComponent } from "@/app/contexts/local/response-form/ResponseFormHandlerComponent/ResponseFormHandlerComponent";

const FormPreviewStructure = () => {
  const { currentForm, formId } = useCurrentBuildForm();

  const sections = useMemo(() => currentForm?.sections ?? [], [currentForm]);
  const formSettings = useMemo(
    () => currentForm?.settings ?? DEFAULT_FORM_SETTINGS,
    [currentForm],
  );

  // `enabled`/`maxScore`/`scale` vêm de `formSettings.evaluation.scoringMode`
  // (a fonte real do toggle "Habilitar pontuação" no builder — ver
  // `BuilderScoringProvider.config`), não de `scoring.config.enabled`: esse
  // campo só é setado no load inicial do form e nunca é reescrito pelo
  // toggle (`enableScoring`/`disableScoring` só chamam `updateFormSetting`,
  // nunca `updateScoringConfig({enabled})`). `scoring.config` só contribui
  // `scale`/`autoDistribute`/`showPointsPreview`. Mesmo merge que
  // `withEffectiveScoring` já faz para a validação do builder
  // (`validateScoring`) — sem isto o preview ficava sempre com
  // `scoringEnabled: false`, escondendo rubrica/peso/score mesmo com
  // scoring habilitado e a validação já acusando rubrica pendente.
  const rawScoringConfig = useFormBuilderStore((state) => state.scoring.config);
  const scoringConfig = useMemo(() => {
    const { enabled, maxScore, scale } = syncScoringWithSettings(formSettings);
    return { ...rawScoringConfig, enabled, maxScore, scale };
  }, [formSettings, rawScoringConfig]);

  const { features } = useResponseFormFeatures({
    settings: currentForm?.settings,
  });

  // Seed preview-specific — persistida para manter o mesmo embaralhamento
  const { seed: shuffleSeed } = useAppFormShuffleSeed({
    formId,
    isPreview: true,
    persistSeed: true,
  });

  // Auto-save preview-specific
  const {
    isPreviewDirty,
    handleAutoSave,
    clearAutoSave,
    markPreviewAsSaved,
    initialResponses,
    initialScoringData,
  } = usePreviewAutoSaveManager({
    formId,
    onMarkAsSaved: () => console.log("Preview marcado como salvo"),
  });

  // Rastreamento de dados não salvos no unload
  usePreviewInitializeUnsavedData({ formId, isPreviewDirty });

  return (
    <ResponseFormProviderGroup
      sections={sections}
      features={features}
      formSettings={formSettings}
      scoringConfig={scoringConfig}
      formId={formId}
      isPreview={true}
      initialResponses={initialResponses}
      initialScoringData={initialScoringData}
      onAutoSave={handleAutoSave}
      autoSaveDebounceMs={1500}
      clearAutoSave={clearAutoSave}
      markAsSaved={markPreviewAsSaved}
      shuffleSeed={shuffleSeed}
      onResponseChange={(responses) => {
        console.log("Respostas atualizadas no preview:", responses);
      }}
    >
      <ResponseFormHandlerComponent extraContent={<PreviewPanelsGroup />} />
    </ResponseFormProviderGroup>
  );
};

export default FormPreviewStructure;
