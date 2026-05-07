import { useMemo } from "react";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { useAppFormShuffleSeed } from "@/shared/hooks/app-form/useAppFormShuffleSeed";
import { useResponseFormFeatures } from "@/shared/hooks/app-form/useResponseFormFeatures";
import { ResponseFormProviderGroup } from "@/app/contexts/local/response-form/ResponseFormProviderGroup/ResponseFormProviderGroup";
import { usePreviewAutoSaveManager } from "../../hooks/saving/usePreviewAutoSaveManager";
import { usePreviewInitializeUnsavedData } from "../../hooks/saving/usePreviewInitializeUnsavedData";
import { DEFAULT_FORM_SETTINGS } from "@/shared/types/features/form/form-settings.types";
import { DEFAULT_FORM_SCORING_CONFIG } from "@/shared/types/features/form/form-scoring.types";
import PreviewPanelsGroup from "../PreviewPanelsGroup";
import { ResponseFormHandlerComponent } from "@/app/contexts/local/response-form/ResponseFormHandlerComponent/ResponseFormHandlerComponent";

const FormPreviewStructure = () => {
  const { currentForm, formId } = useCurrentBuildForm();

  const sections = useMemo(() => currentForm?.sections ?? [], [currentForm]);
  const formSettings = useMemo(
    () => currentForm?.settings ?? DEFAULT_FORM_SETTINGS,
    [currentForm],
  );
  const scoringConfig = useMemo(
    () => currentForm?.scoring ?? DEFAULT_FORM_SCORING_CONFIG,
    [currentForm],
  );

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
