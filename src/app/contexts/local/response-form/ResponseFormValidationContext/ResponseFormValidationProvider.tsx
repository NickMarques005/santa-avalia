import React, { useMemo, useCallback, useState, useEffect } from "react";
import { ResponseFormValidationContext } from "./ResponseFormValidationContext";
import {
  ResponseFormFocusRequest,
  ResponseFormValidationContextValue,
  ResponseFormValidationProviderProps,
} from "./types";
import { useFormSectionEndAction } from "../FormSectionEndActionContext";
import { BaseValidationResult } from "@/shared/types/validation/base-validation.types";
import { useResponseFormData } from "../ResponseFormDataContext";
import { useResponseScoringData } from "../ResponseScoringDataContext";
import {
  buildResponseFormErrorMap,
  collectResponseFormErrors,
  collectResponseFormIssues,
  ResponseFormIssue,
} from "@/shared/lib/validation/response-form-validation";

export const ResponseFormValidationProvider: React.FC<
  ResponseFormValidationProviderProps
> = ({ sections, children }) => {
  const { getValidSections } = useFormSectionEndAction();
  const { responses } = useResponseFormData();
  const { scoringData } = useResponseScoringData();

  // Estado centralizado de erros de validação
  const [issues, setIssues] = useState<ResponseFormIssue[]>([]);

  // Derivados — recalculados apenas quando os erros mudam
  const validationErrors = useMemo(() => issues.map((issue) => issue.message), [issues]);
  const validationErrorMap = useMemo(() => buildResponseFormErrorMap(issues), [issues]);

  const hasValidationErrors = issues.length > 0;

  // Pedido de foco numa questão com erro; o nonce repete o pulo mesmo quando a questão é a mesma.
  const [focusRequest, setFocusRequest] = useState<ResponseFormFocusRequest | null>(null);

  const focusValidationIssue = useCallback(
    (index: number) => {
      const issue = issues[index];
      if (issue) setFocusRequest({ questionId: issue.questionId, nonce: Date.now() });
    },
    [issues]
  );

   /**
   * Revalidação reativa: roda sempre que responses ou scoringData mudam,
   * mas apenas se já houver erros ativos.
   */
  useEffect(() => {
    if (!hasValidationErrors) return;

    const validSections = getValidSections();
    const allContents = validSections.flatMap((s) => s.content);
    setIssues(collectResponseFormIssues(allContents, responses, scoringData));
  }, [responses, scoringData]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Limpa todos os erros de validação armazenados.
   * Chamado após validação bem-sucedida,
   * ou pode ser exposto para limpeza manual.
   */
  const clearValidationErrors = useCallback(() => {
    setIssues([]);
  }, []);

  /**
   * Valida todas as respostas e scoring das seções ativas.
   * Persiste os erros no estado interno para consumo pela UI.
   */
  const validateResponses = useCallback(async (): Promise<BaseValidationResult> => {
    const validSections = getValidSections();
    const allContents = validSections.flatMap((s) => s.content);
    const found = collectResponseFormIssues(allContents, responses, scoringData);

    setIssues(found);
    // Envio barrado: leva o usuário à primeira questão com erro, onde quer que ela esteja.
    if (found.length > 0) setFocusRequest({ questionId: found[0].questionId, nonce: Date.now() });

    return { isValid: found.length === 0, errors: found.map((issue) => issue.message) };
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
      focusRequest,
      focusValidationIssue,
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
      focusRequest,
      focusValidationIssue,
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