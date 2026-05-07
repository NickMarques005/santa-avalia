import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import type {
  FormQuestionFeature,
  FormTitleDescriptionFeature,
  FormImageFeature,
  FormContentFeature
} from "@/shared/types/features/form/form-feature.types";
import type { FormContentType } from "@/shared/types/features/form/form-content.types";
import {
  QUESTION_FEATURES_MAP,
  getQuestionFeatures
} from "@/shared/constants/options/dropdown/form-builder/builderQuestionFeaturesActionDropdown.options";
import { getTitleDescriptionFeatures } from "@/shared/constants/options/dropdown/form-builder/builderTitleDescriptionFeaturesActionDropdown.options";
import { getImageFeatures } from "@/shared/constants/options/dropdown/form-builder/builderImageFeaturesActionDropdown.options";
import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import { FormContentFeatureContextValue, FormContentFeatureProviderProps } from "./types";
import { FormContentFeatureContext } from "./FormContentFeatureContext";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

const FormContentFeatureProvider: React.FC<FormContentFeatureProviderProps> = ({ children }) => {
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const updateQuestion = useFormBuilderStore((s) => s.updateQuestion);
  const updateTitleDescription = useFormBuilderStore((s) => s.updateTitleDescription);
  const updateImage = useFormBuilderStore((s) => s.updateImage);

  // Helper para encontrar conteúdo
  const findContent = useCallback(
    (itemId: string) => {
      for (const section of sections) {
        const content = section.content.find((c) => c.id === itemId);
        if (content) {
          return { sectionId: section.id, content };
        }
      }
      return null;
    },
    [sections]
  );

  // Pega o tipo de conteudo
  const getContentType = useCallback(
    (itemId: string): FormContentType | null => {
      const result = findContent(itemId);
      return result?.content.type || null;
    },
    [findContent]
  );

  // Verifica se um item tem uma feature ativa (funciona para qualquer tipo)
  const hasFeature = useCallback(
    (itemId: string, feature: FormContentFeature): boolean => {
      const result = findContent(itemId);
      if (!result) return false;

      const activeFeatures: FormContentFeature[] = result.content.activeFeatures || [];
      return activeFeatures.includes(feature);
    },
    [findContent]
  );

  // ========== MÉTODOS GENÉRICOS ==========
  
  // Pega features ativas de qualquer tipo de conteúdo
  const getActiveFeatures = useCallback(
    (itemId: string): FormContentFeature[] => {
      const result = findContent(itemId);
      if (!result) return [];
      return result.content.activeFeatures || [];
    },
    [findContent]
  );

  // Pega features disponíveis baseado no tipo de conteúdo (retorna ActionDropdownOption)
  const getAvailableFeatures = useCallback(
    (contentType: FormContentType, questionType?: FormQuestionType): ActionDropdownOption<FormContentFeature>[] => {
      if (contentType === 'question' && questionType) {
        return getQuestionFeatures(questionType);
      }
      
      if (contentType === 'title-description') {
        return getTitleDescriptionFeatures();
      }
      
      if (contentType === 'image') {
        return getImageFeatures();
      }
      
      return [];
    },
    []
  );

  // Toggle genérico que detecta o tipo de conteúdo e delega
  const toggleFeature = useCallback(
    (itemId: string, feature: FormContentFeature) => {
      const result = findContent(itemId);
      if (!result) {
        console.warn(`Item ${itemId} não encontrado`);
        return;
      }

      const { sectionId, content } = result;
      const currentFeatures: FormContentFeature[] = content.activeFeatures || [];
      const isActive = currentFeatures.includes(feature);

      const newFeatures = isActive
        ? currentFeatures.filter((f) => f !== feature)
        : [...currentFeatures, feature];

      // Delega para a função correta baseado no tipo
      if (content.type === 'question') {
        updateQuestion(sectionId, itemId, { activeFeatures: newFeatures as FormQuestionFeature[] });
      } else if (content.type === 'title-description') {
        updateTitleDescription(sectionId, itemId, { activeFeatures: newFeatures as FormTitleDescriptionFeature[] });
      } else if (content.type === 'image') {
        updateImage(sectionId, itemId, { activeFeatures: newFeatures as FormImageFeature[] });
      }
    },
    [findContent, updateQuestion, updateTitleDescription, updateImage]
  );

  // Questão
  const getActiveQuestionFeatures = useCallback(
    (questionId: string): FormQuestionFeature[] => {
      const result = findContent(questionId);
      if (!result || result.content.type !== 'question') return [];
      return result.content.activeFeatures || [];
    },
    [findContent]
  );

  const isQuestionFeatureActive = useCallback(
    (questionId: string, feature: FormQuestionFeature): boolean => {
      const features = getActiveQuestionFeatures(questionId);
      return features.includes(feature);
    },
    [getActiveQuestionFeatures]
  );

  const isQuestionFeatureAvailable = useCallback(
    (questionType: FormQuestionType, feature: FormQuestionFeature): boolean => {
      const availableFeatures = QUESTION_FEATURES_MAP[questionType] || [];
      return availableFeatures.some((f) => f.value === feature);
    },
    []
  );

  const getAvailableQuestionFeatures = useCallback(
    (questionType: FormQuestionType) => {
      return getQuestionFeatures(questionType);
    },
    []
  );

  const toggleQuestionFeature = useCallback(
    (questionId: string, feature: FormQuestionFeature, questionType: FormQuestionType) => {
      if (!isQuestionFeatureAvailable(questionType, feature)) {
        console.warn(`Feature ${feature} não disponível para o tipo ${questionType}`);
        return;
      }

      const result = findContent(questionId);
      if (!result || result.content.type !== 'question') {
        console.warn(`Questão ${questionId} não encontrada`);
        return;
      }

      const { sectionId, content } = result;
      const currentFeatures = content.activeFeatures || [];
      const isActive = currentFeatures.includes(feature);

      const newFeatures = isActive
        ? currentFeatures.filter((f) => f !== feature)
        : [...currentFeatures, feature];

      updateQuestion(sectionId, questionId, { activeFeatures: newFeatures });
    },
    [isQuestionFeatureAvailable, findContent, updateQuestion]
  );

  const updateQuestionFeatures = useCallback(
    (questionId: string, features: FormQuestionFeature[]) => {
      const result = findContent(questionId);
      if (!result || result.content.type !== 'question') {
        console.warn(`Questão ${questionId} não encontrada`);
        return;
      }

      const { sectionId } = result;
      updateQuestion(sectionId, questionId, { activeFeatures: features });
    },
    [findContent, updateQuestion]
  );

  // Title Description
  const getActiveTitleDescriptionFeatures = useCallback(
    (itemId: string): FormTitleDescriptionFeature[] => {
      const result = findContent(itemId);
      if (!result || result.content.type !== 'title-description') return [];
      return result.content.activeFeatures || [];
    },
    [findContent]
  );

  const isTitleDescriptionFeatureActive = useCallback(
    (itemId: string, feature: FormTitleDescriptionFeature): boolean => {
      const features = getActiveTitleDescriptionFeatures(itemId);
      return features.includes(feature);
    },
    [getActiveTitleDescriptionFeatures]
  );

  const toggleTitleDescriptionFeature = useCallback(
    (itemId: string, feature: FormTitleDescriptionFeature) => {
      const result = findContent(itemId);
      if (!result || result.content.type !== 'title-description') {
        console.warn(`Title-Description ${itemId} não encontrado`);
        return;
      }

      const { sectionId, content } = result;
      const currentFeatures = content.activeFeatures || [];
      const isActive = currentFeatures.includes(feature);

      const newFeatures = isActive
        ? currentFeatures.filter((f) => f !== feature)
        : [...currentFeatures, feature];

      updateTitleDescription(sectionId, itemId, { activeFeatures: newFeatures });
    },
    [findContent, updateTitleDescription]
  );

  const getAvailableTitleDescriptionFeatures = useCallback(() => {
    return getTitleDescriptionFeatures();
  }, []);

  // Imagem
  const getActiveImageFeatures = useCallback(
    (itemId: string): FormImageFeature[] => {
      const result = findContent(itemId);
      if (!result || result.content.type !== 'image') return [];
      return result.content.activeFeatures || [];
    },
    [findContent]
  );

  const isImageFeatureActive = useCallback(
    (itemId: string, feature: FormImageFeature): boolean => {
      const features = getActiveImageFeatures(itemId);
      return features.includes(feature);
    },
    [getActiveImageFeatures]
  );

  const toggleImageFeature = useCallback(
    (itemId: string, feature: FormImageFeature) => {
      const result = findContent(itemId);
      if (!result || result.content.type !== 'image') {
        console.warn(`Image ${itemId} não encontrada`);
        return;
      }

      const { sectionId, content } = result;
      const currentFeatures = content.activeFeatures || [];
      const isActive = currentFeatures.includes(feature);

      const newFeatures = isActive
        ? currentFeatures.filter((f) => f !== feature)
        : [...currentFeatures, feature];

      updateImage(sectionId, itemId, { activeFeatures: newFeatures });
    },
    [findContent, updateImage]
  );

  const getAvailableImageFeatures = useCallback(() => {
    return getImageFeatures();
  }, []);

  const value: FormContentFeatureContextValue = useMemo(
    () => ({
      // Genérico
      getContentType,
      hasFeature,
      getActiveFeatures,
      getAvailableFeatures,
      toggleFeature,
      // Questão
      getActiveQuestionFeatures,
      isQuestionFeatureActive,
      isQuestionFeatureAvailable,
      getAvailableQuestionFeatures,
      toggleQuestionFeature,
      updateQuestionFeatures,
      // Title-Description
      getActiveTitleDescriptionFeatures,
      isTitleDescriptionFeatureActive,
      toggleTitleDescriptionFeature,
      getAvailableTitleDescriptionFeatures,
      // Imagem
      getActiveImageFeatures,
      isImageFeatureActive,
      toggleImageFeature,
      getAvailableImageFeatures,
    }),
    [
      getContentType,
      hasFeature,
      getActiveFeatures,
      getAvailableFeatures,
      toggleFeature,
      getActiveQuestionFeatures,
      isQuestionFeatureActive,
      isQuestionFeatureAvailable,
      getAvailableQuestionFeatures,
      toggleQuestionFeature,
      updateQuestionFeatures,
      getActiveTitleDescriptionFeatures,
      isTitleDescriptionFeatureActive,
      toggleTitleDescriptionFeature,
      getAvailableTitleDescriptionFeatures,
      getActiveImageFeatures,
      isImageFeatureActive,
      toggleImageFeature,
      getAvailableImageFeatures,
    ]
  );

  return (
    <FormContentFeatureContext.Provider value={value}>
      {children}
    </FormContentFeatureContext.Provider>
  );
};

export default FormContentFeatureProvider;