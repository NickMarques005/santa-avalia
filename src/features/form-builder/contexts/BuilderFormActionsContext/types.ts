import { ReactNode } from "react";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import type { InlineImageData } from "@/shared/types/image/inline-image.types";
import type { FormQuestion } from "@/features/form/types/form-content.types";
import type { QuestionValidationConfig } from "@/features/form/types/form-question-config.types";
import { BuilderItemType } from "@/features/form-builder/types/form-builder-selection.types";
import { FormSection, SectionEndAction, SectionFlow } from "@/features/form/types/form.types";

export interface BuilderFormActionContextValue {
  // Ações de questão
  addNewQuestion: (questionType?: FormQuestionType) => void;
  addQuestionToSection: (
    sectionId: string,
    questionType: FormQuestionType
  ) => void;
  updateQuestion: (
    sectionId: string,
    questionId: string,
    updates: Partial<FormQuestion>
  ) => void;
  updateQuestionTitle: (
    sectionId: string,
    questionId: string,
    title: string
  ) => void;
  updateQuestionDescription: (
    sectionId: string,
    questionId: string,
    description: string
  ) => void;
  updateQuestionPlaceholder: (
    sectionId: string,
    questionId: string,
    placeholder: string
  ) => void;
  updateQuestionValidation: (
    sectionId: string,
    questionId: string,
    validation: QuestionValidationConfig
  ) => void;
  changeQuestionType: (
    sectionId: string,
    questionId: string,
    newType: FormQuestionType
  ) => void;
  toggleQuestionInlineImage: (sectionId: string, questionId: string) => void;
  updateQuestionInlineImage: (
    sectionId: string,
    questionId: string,
    imageData: InlineImageData
  ) => void;
  toggleQuestionRequired: (sectionId: string, questionId: string) => void;
  duplicateQuestion: (sectionId: string, questionId: string) => void;
  removeQuestion: (sectionId: string, questionId: string) => void;

  // Ações de título/descrição
  addNewTitleDescription: () => void;
  addTitleDescriptionToSection: (sectionId: string) => void;

  // Ações de imagem
  addNewImage: () => void;
  addImageToSection: (sectionId: string) => void;

  // Ações de vídeo
  addNewVideo: () => void;
  addVideoToSection: (sectionId: string) => void;

  // Ações de seção
  addNewSection: () => void;
  addNewSectionToEnd: () => void;
  addSectionAfter: (afterSectionId: string) => void;
  duplicateSection: (sectionId: string) => void;
  deleteSection: (sectionId: string) => void;
  reorderSections: (newSections: FormSection[]) => void;
  // Ações de endAction
  updateSectionEndAction: (sectionId: string, endAction: SectionEndAction) => void;
  updateSectionFlow: (sectionId: string, flow: SectionFlow | undefined) => void;
  getSectionEndAction: (sectionId: string) => SectionEndAction;


  // Ações genéricas
  duplicateSelectedItem: (itemId?: string, itemType?: BuilderItemType) => void
  deleteSelectedItem: (itemId?: string, itemType?: BuilderItemType) => void
}

export interface BuilderFormActionProviderProps {
  children: ReactNode;
}
