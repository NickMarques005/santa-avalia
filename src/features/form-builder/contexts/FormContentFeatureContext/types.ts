// types.ts
import { ReactNode } from "react";
import type {
  FormQuestionFeature,
  FormTitleDescriptionFeature,
  FormImageFeature,
  FormContentFeature,
} from "@/features/form/types/form-feature.types";
import type { FormContentType } from "@/features/form/types/form-content.types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export interface FormContentFeatureContextValue {
  // Métodos genéricos
  getContentType: (itemId: string) => FormContentType | null;
  hasFeature: (itemId: string, feature: FormContentFeature) => boolean;
  getActiveFeatures: (itemId: string) => FormContentFeature[];
  getAvailableFeatures: (
    contentType: FormContentType,
    questionType?: FormQuestionType
  ) => ActionDropdownOption<FormContentFeature>[];
  toggleFeature: (itemId: string, feature: FormContentFeature) => void;

  // Métodos específicos para questões
  getActiveQuestionFeatures: (questionId: string) => FormQuestionFeature[];
  isQuestionFeatureActive: (
    questionId: string,
    feature: FormQuestionFeature
  ) => boolean;
  isQuestionFeatureAvailable: (
    questionType: FormQuestionType,
    feature: FormQuestionFeature
  ) => boolean;
  getAvailableQuestionFeatures: (
    questionType: FormQuestionType
  ) => ActionDropdownOption<FormQuestionFeature>[];
  toggleQuestionFeature: (
    questionId: string,
    feature: FormQuestionFeature,
    questionType: FormQuestionType
  ) => void;
  updateQuestionFeatures: (
    questionId: string,
    features: FormQuestionFeature[]
  ) => void;

  // Métodos específicos para title-description
  getActiveTitleDescriptionFeatures: (
    itemId: string
  ) => FormTitleDescriptionFeature[];
  isTitleDescriptionFeatureActive: (
    itemId: string,
    feature: FormTitleDescriptionFeature
  ) => boolean;
  toggleTitleDescriptionFeature: (
    itemId: string,
    feature: FormTitleDescriptionFeature
  ) => void;
  getAvailableTitleDescriptionFeatures: () => ActionDropdownOption<FormTitleDescriptionFeature>[];

  // Métodos específicos para imagem
  getActiveImageFeatures: (itemId: string) => FormImageFeature[];
  isImageFeatureActive: (itemId: string, feature: FormImageFeature) => boolean;
  toggleImageFeature: (itemId: string, feature: FormImageFeature) => void;
  getAvailableImageFeatures: () => ActionDropdownOption<FormImageFeature>[];

  // Vídeo (mesmas features do bloco de imagem)
  getActiveVideoFeatures: (itemId: string) => FormImageFeature[];
  toggleVideoFeature: (itemId: string, feature: FormImageFeature) => void;
  getAvailableVideoFeatures: () => ActionDropdownOption<FormImageFeature>[];
}

export interface FormContentFeatureProviderProps {
  children: ReactNode;
}
