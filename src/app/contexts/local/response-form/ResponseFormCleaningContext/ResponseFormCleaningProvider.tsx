import React, { useCallback, useMemo } from "react";
import { useAppFormClear } from "@/shared/hooks/app-form/useAppFormClear";
import { ResponseFormCleaningContext } from "./ResponseFormCleaningContext";
import { ResponseFormCleaningProviderProps } from "./types";
import { useResponseFormData } from "@/app/contexts/local/response-form/ResponseFormDataContext";
import { useResponseScoringData } from "@/app/contexts/local/response-form/ResponseScoringDataContext";

/**
 * ResponseFormCleaningProvider
 *
 * Responsabilidade: orquestrar a limpeza completa do formulário.
 *
 * Fluxo de limpeza:
 * 1. clearResponses() — limpa respostas do formulário
 * 2. clearScoringData() — limpa rubricas e pontuações manuais
 * 3. onClear?.() — callback externo opcional
 */
export const ResponseFormCleaningProvider: React.FC<ResponseFormCleaningProviderProps> = ({
  onClear,
  onSuccess,
  requireConfirmation = true,
  isPreview = false,
  children,
}) => {
  const { clearResponses } = useResponseFormData();
  const { clearScoringData } = useResponseScoringData();

  // Limpeza completa: respostas + scoring + callback externo
  const handleClearAll = useCallback(() => {
    clearResponses();
    clearScoringData();
    onClear?.();
  }, [clearResponses, clearScoringData, onClear]);

  const formClearConfirmation = useAppFormClear({
    onClear: handleClearAll,
    onSuccess,
    requireConfirmation,
    isPreview,
  });

  const contextValue = useMemo(
    () => ({
      isConfirmationOpen: formClearConfirmation.isConfirmationOpen,
      isClearing: formClearConfirmation.isClearing,
      openConfirmation: formClearConfirmation.openConfirmation,
      closeConfirmation: formClearConfirmation.closeConfirmation,
      handleClearAllWithConfirmation: formClearConfirmation.handleClear,
      handleClearAll
    }),
    [
      formClearConfirmation.isConfirmationOpen,
      formClearConfirmation.isClearing,
      formClearConfirmation.openConfirmation,
      formClearConfirmation.closeConfirmation,
      formClearConfirmation.handleClear,
      handleClearAll
    ]
  );

  return (
    <ResponseFormCleaningContext.Provider value={contextValue}>
      {children}
    </ResponseFormCleaningContext.Provider>
  );
};

ResponseFormCleaningProvider.displayName = "ResponseFormCleaningProvider";