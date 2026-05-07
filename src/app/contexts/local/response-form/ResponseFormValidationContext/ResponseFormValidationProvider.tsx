import React, { useMemo, useCallback, useState, useEffect } from "react";
import { ResponseFormValidationContext } from "./ResponseFormValidationContext";
import {
  ResponseFormValidationContextValue,
  ResponseFormValidationProviderProps,
} from "./types";
import { useFormSectionEndAction } from "../FormSectionEndActionContext";
import { BaseValidationResult } from "@/shared/types/validation/base-validation.types";
import { useResponseFormData } from "../ResponseFormDataContext";
import { useResponseScoringData } from "../ResponseScoringDataContext";
import { buildResponseFormErrorMap, collectResponseFormErrors } from "@/shared/lib/validation/response-form-validation";

export const ResponseFormValidationProvider: React.FC<
  ResponseFormValidationProviderProps
> = ({ sections, children }) => {
  const { getValidSections } = useFormSectionEndAction();
  const { responses } = useResponseFormData();
  const { scoringData } = useResponseScoringData();

  // Estado centralizado de erros de validação
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Mapa derivado — recalculado apenas quando os erros ou seções mudam
  const validationErrorMap = useMemo(
    () => buildResponseFormErrorMap(validationErrors, sections),
    [validationErrors, sections]
  );

  const hasValidationErrors = validationErrors.length > 0;

   /**
   * Revalidação reativa: roda sempre que responses ou scoringData mudam,
   * mas apenas se já houver erros ativos.
   */
  useEffect(() => {
    if (!hasValidationErrors) return;

    const validSections = getValidSections();
    const allContents = validSections.flatMap((s) => s.content);
    const errors = collectResponseFormErrors(allContents, responses, scoringData);

    setValidationErrors(errors);
  }, [responses, scoringData]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Limpa todos os erros de validação armazenados.
   * Chamado após validação bem-sucedida,
   * ou pode ser exposto para limpeza manual.
   */
  const clearValidationErrors = useCallback(() => {
    setValidationErrors([]);
  }, []);

  /**
   * Valida todas as respostas e scoring das seções ativas.
   * Persiste os erros no estado interno para consumo pela UI.
   */
  const validateResponses = useCallback(async (): Promise<BaseValidationResult> => {
    const validSections = getValidSections();
    const allContents = validSections.flatMap((s) => s.content);
    const errors = collectResponseFormErrors(allContents, responses, scoringData);

    setValidationErrors(errors);

    const isValid = errors.length === 0;

    return { isValid, errors };
  }, [responses, scoringData, getValidSections]);

  /**
   * Valida uma seção específica pelo id.
   * Não altera o estado global de erros — uso pontual/externo.
   */
  const validateSection = useCallback(
    async (sectionId: string): Promise<BaseValidationResult> => {
      const section = sections.find((s) => s.id === sectionId);

      if (!section) {
        return { isValid: false, errors: ["Seção não encontrada"] };
      }

      const errors = collectResponseFormErrors(section.content, responses, scoringData);
      return { isValid: errors.length === 0, errors };
    },
    [sections, responses, scoringData]
  );

  /**
   * Valida uma questão específica pelo id.
   * Não altera o estado global de erros — uso pontual/externo.
   */
  const validateQuestion = useCallback(
    async (questionId: string): Promise<BaseValidationResult> => {
      for (const section of sections) {
        const found = section.content.find((c) => c.id === questionId);

        if (found?.type === "question") {
          const errors = collectResponseFormErrors([found], responses, scoringData);
          return { isValid: errors.length === 0, errors };
        }
      }

      return { isValid: false, errors: ["Questão não encontrada"] };
    },
    [sections, responses, scoringData]
  );

  const value: ResponseFormValidationContextValue = useMemo(
    () => ({
      // Estado de erros
      validationErrors,
      validationErrorMap,
      hasValidationErrors,
      clearValidationErrors,
      // Funções de validação
      validateResponses,
      validateSection,
      validateQuestion,
    }),
    [
      validationErrors,
      validationErrorMap,
      hasValidationErrors,
      clearValidationErrors,
      validateResponses,
      validateSection,
      validateQuestion,
    ]
  );

  return (
    <ResponseFormValidationContext.Provider value={value}>
      {children}
    </ResponseFormValidationContext.Provider>
  );
};

ResponseFormValidationProvider.displayName = "ResponseFormValidationProvider";