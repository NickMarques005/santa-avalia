import { FormSection } from "@/features/form/types/form.types";
import { BaseValidationResult } from "@/shared/types/validation/base-validation.types";

// Props do provider de validação
export interface ResponseFormValidationProviderProps {
  sections: FormSection[];
  children: React.ReactNode;
}

export interface ResponseFormFocusRequest {
  questionId: string;
  nonce: number;
}

// Contexto de validação
export interface ResponseFormValidationContextValue {
  // Estado de erros — consumido diretamente pela UI
  validationErrors: string[];
  validationErrorMap: Record<string, string>;
  hasValidationErrors: boolean;
  clearValidationErrors: () => void;
  focusRequest: ResponseFormFocusRequest | null;
  focusValidationIssue: (index: number) => void;

  // Funções de validação
  validateResponses: () => Promise<BaseValidationResult>;
  validateSection: (sectionId: string) => Promise<BaseValidationResult>;
  validateQuestion: (questionId: string) => Promise<BaseValidationResult>;
}