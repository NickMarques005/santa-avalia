import { useState, useCallback } from "react";
import {
  FormResponses,
  QuestionResponseValue,
} from "@/shared/types/features/form/form.response.types";

interface UseAppFormResponsesOptions {
  initialResponses?: FormResponses;
  onResponseChange?: (responses: FormResponses) => void;
}

interface UseAppFormResponsesReturn {
  responses: FormResponses;
  updateResponse: (questionId: string, value: QuestionResponseValue) => void;
  clearResponses: () => void;
  setResponses: (responses: FormResponses) => void;
  hasResponses: boolean;
}

/**
 * Hook reutilizável para gerenciar respostas de formulário.
 */
export const useAppFormResponses = (
  options: UseAppFormResponsesOptions = {}
): UseAppFormResponsesReturn => {
  const { initialResponses = {}, onResponseChange } = options;

  const [responses, setResponsesState] = useState<FormResponses>(initialResponses);

  const updateResponse = useCallback(
    (questionId: string, value: QuestionResponseValue) => {
      setResponsesState((prev) => {
        const newResponses: FormResponses = {
          ...prev,
          [questionId]: value,
        };
        // onResponseChange é chamado dentro do setter para garantir
        // que recebe o valor mais recente (não o closure stale)
        onResponseChange?.(newResponses);
        return newResponses;
      });
    },
    [onResponseChange]
  );

  const clearResponses = useCallback(() => {
    setResponsesState({});
    onResponseChange?.({});
  }, [onResponseChange]);

  // setResponses público (para restaurar rascunho via initialResponses)
  const setResponses = useCallback((newResponses: FormResponses) => {
    setResponsesState(newResponses);
    onResponseChange?.(newResponses);
  }, [onResponseChange]);

  const hasResponses = Object.keys(responses).length > 0;

  return {
    responses,
    updateResponse,
    clearResponses,
    setResponses,
    hasResponses,
  };
};