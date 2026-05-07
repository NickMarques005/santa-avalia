import { useMemo } from "react";
import { FormQuestionType } from "@/shared/types/features/form/form.types";
import { getQuestionFeatures } from "@/shared/constants/options/dropdown/form-builder/builderQuestionFeaturesActionDropdown.options";
import { FormQuestionFeature } from "@/shared/types/features/form/form-question-config.types";

export interface UseQuestionFeaturesArgs {
  questionType: FormQuestionType;
  activeFeatures: FormQuestionFeature[];
}

export interface UseQuestionFeaturesReturn {
  availableFeatures: ReturnType<typeof getQuestionFeatures>;
  isFeatureActive: (feature: FormQuestionFeature) => boolean;
  hasFeature: (feature: FormQuestionFeature) => boolean;
}

export function useQuestionFeatures({
  questionType,
  activeFeatures,
}: UseQuestionFeaturesArgs): UseQuestionFeaturesReturn {
  // Obter funcionalidades disponíveis para o tipo atual
  const availableFeatures = useMemo(() => {
    return getQuestionFeatures(questionType);
  }, [questionType]);

  // Verificar se uma funcionalidade está ativa
  const isFeatureActive = (feature: FormQuestionFeature): boolean => {
    return activeFeatures.includes(feature);
  };

  // Verificar se uma funcionalidade está disponível para o tipo atual
  const hasFeature = (feature: FormQuestionFeature): boolean => {
    return availableFeatures.some((f) => f.value === feature);
  };

  return {
    availableFeatures,
    isFeatureActive,
    hasFeature,
  };
}
