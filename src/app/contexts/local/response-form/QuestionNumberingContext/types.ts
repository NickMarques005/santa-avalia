import { FormSection } from "@/shared/types/features/form/form.types";

export interface QuestionNumberingContextValue {
  isEnabled: boolean;
  getQuestionNumber: (sectionId: string, questionId: string) => number | null;
  getQuestionNumberInSection: (sectionId: string, questionId: string) => number | null;
  totalQuestions: number;
}

export interface QuestionNumberingProviderProps {
  sections: FormSection[];
  isEnabled: boolean;
  children: React.ReactNode;
}