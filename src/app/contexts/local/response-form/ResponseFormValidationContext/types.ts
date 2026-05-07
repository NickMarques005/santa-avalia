import { FormSection } from "@/shared/types/features/form/form.types";
import { BaseValidationResult } from "@/shared/types/validation/base-validation.types";

// Props do provider de validação
export interface ResponseFormValidationProviderProps {
  sections: FormSection[];
  children: React.ReactNode;
}

// Contexto de validação
export interface ResponseFormValidationContextValue {
  // Estado de erros — consumido diretamente pela UI
  validationErrors: string[];
  validationErrorMap: Record<string, string>;
  hasValidationErrors: boolean;
  clearValidationErrors: () => void;

  // Funções de validação
  validateResponses: () => Promise<BaseValidationResult>;
  validateSection: (sectionId: string) => Promise<BaseValidationResult>;
  validateQuestion: (questionId: string) => Promise<BaseValidationResult>;
}