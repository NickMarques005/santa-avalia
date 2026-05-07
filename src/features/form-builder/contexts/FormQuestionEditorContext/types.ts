// types.ts - FormQuestionEditor
import { InlineImageData } from "@/shared/types/image/inline-image.types";
import { FormQuestionType, QuestionValidationConfig } from "@/shared/types/features/form/form-question-config.types";
import { FormQuestion } from "@/shared/types/features/form/form-content.types";

export interface FormQuestionEditorProviderProps {
  children: React.ReactNode;
}

export interface FormQuestionEditorActions {
  // Atualizações genéricas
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

  // Tipo da questão
  changeQuestionType: (
    sectionId: string,
    questionId: string,
    newType: FormQuestionType
  ) => void;

  // Inline Image
  toggleQuestionInlineImage: (sectionId: string, questionId: string) => void;
  updateQuestionInlineImage: (
    sectionId: string,
    questionId: string,
    imageData: InlineImageData
  ) => void;

  // Ações de questão
  toggleQuestionRequired: (sectionId: string, questionId: string) => void;
  duplicateQuestion: (sectionId: string, questionId: string) => void;
  removeQuestion: (sectionId: string, questionId: string) => void;
}