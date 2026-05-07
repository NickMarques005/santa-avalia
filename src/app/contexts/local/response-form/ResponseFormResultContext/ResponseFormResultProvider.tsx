import React, { useState, useCallback, useMemo } from "react";
import { ResponseFormResultContext } from "./ResponseFormResultContext";
import { FormPreviewResult } from "@/shared/types/features/form/form.draft.types";
import { FormResponses, FormScoringData } from "@/shared/types/features/form/form.response.types";
import { FormScoreResult } from "@/shared/types/features/form/form-scoring-response.types";
import { useLocalStorage } from "@/app/contexts/global/storage/LocalStorageContext";
import { getFormPreviewResultKey } from "@/shared/constants/storage/local/localStorage-keys";
import { ResponseFormResultProviderProps } from "./types";

/**
 * Provider para o gerenciamento de resultado do formulário de preview.
 *
 * Centraliza o resultado do formulário de preview.
 * - Inicializa lendo do localStorage
 * - Após submit, atualiza estado em memória e persiste no localStorage
 * - Deve viver no layout wrapper das rotas do preview para sobreviver
 *   à navegação entre /preview e /preview/response
 */
export const ResponseFormResultProvider: React.FC<ResponseFormResultProviderProps> = ({
  formId,
  children,
}) => {
  const { setItem, getItem, removeItem } = useLocalStorage();

  // Inicializa a partir do localStorage (para suportar F5 na página de resultado)
  const [result, setResult] = useState<FormPreviewResult | null>(() => {
    if (!formId) return null;
    try {
      const key = getFormPreviewResultKey(formId);
      return getItem<FormPreviewResult>(key) ?? null;
    } catch {
      return null;
    }
  });

  const saveResult = useCallback(
    (
      responses: FormResponses,
      scoreResult: FormScoreResult | null,
      scoringData?: FormScoringData,
    ) => {
      if (!formId) return;

      const newResult: FormPreviewResult = {
        responses,
        scoringData,
        scoreResult,
        submittedAt: new Date().toISOString(),
      };

      // 1. Atualiza estado em memória (fonte de verdade primária)
      setResult(newResult);

      // 2. Persiste no localStorage (backup para F5)
      try {
        const key = getFormPreviewResultKey(formId);
        setItem(key, newResult);
      } catch (error) {
        console.error("Erro ao persistir resultado do preview:", error);
      }
    },
    [formId, setItem],
  );

  const clearResult = useCallback(() => {
    setResult(null);
    if (!formId) return;
    try {
      const key = getFormPreviewResultKey(formId);
      removeItem(key);
    } catch (error) {
      console.error("Erro ao limpar resultado do preview:", error);
    }
  }, [formId, removeItem]);

  const value = useMemo(
    () => ({
      result,
      hasResult: result !== null,
      saveResult,
      clearResult,
    }),
    [result, saveResult, clearResult],
  );

  return (
    <ResponseFormResultContext.Provider value={value}>
      {children}
    </ResponseFormResultContext.Provider>
  );
};

ResponseFormResultProvider.displayName = "ResponseFormResultProvider";