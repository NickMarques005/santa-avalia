import { ReactNode } from "react";
import { FormResponses, QuestionResponseValue } from "@/shared/types/features/form/form.response.types";

export interface ResponseFormDataContextValue {
  responses: FormResponses;
  updateResponse: (questionId: string, value: QuestionResponseValue) => void;
  clearResponses: () => void;
  setResponses: (responses: FormResponses) => void;
  hasResponses: boolean;
}

export interface ResponseFormDataProviderProps {
  /**
   * Respostas iniciais — útil para restaurar rascunho salvo.
   * Se não fornecido, começa com objeto vazio.
   */
  initialResponses?: FormResponses;
  /**
   * Callback disparado sempre que as respostas mudam.
   * Ideal para sincronizar com auto-save externo ou logging.
   */
  onResponseChange?: (responses: FormResponses) => void;
  children: ReactNode;
}