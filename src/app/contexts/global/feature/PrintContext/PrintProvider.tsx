import React, { useState, useCallback } from "react";
import { PrintContextValue, PrintProviderProps } from "./types";
import { PrintDocumentType, PrintState, PrintStatus } from "@/shared/types/print/print.types";
import { DEFAULT_FORM_PRINT_OPTIONS, FormPrintOptions } from "@/shared/types/features/form/form-print.types";
import { PrintContext } from "./PrintContext";

export const PrintProvider: React.FC<PrintProviderProps> = ({ children }) => {

  // Estado geral
  const [state, setState] = useState<PrintState>({
    status: "idle",
    error: null,
    documentType: null,
    isPanelOptionsOpen: false,
  });

  // Opções específicas de formulário
  const [formOptions, setFormOptions] = useState<FormPrintOptions>(
    DEFAULT_FORM_PRINT_OPTIONS
  );

  const openPrintOptionsPanel = useCallback((type: PrintDocumentType) => {
    console.log(`📄 Abrindo painel de impressão: ${type}`);
    setState((prev) => ({
      ...prev,
      documentType: type,
      isPanelOptionsOpen: true,
      status: "idle",
      error: null,
    }));
  }, []);

  const closePrintOptionsPanel = useCallback(() => {
    console.log("📄 Fechando painel de impressão");
    setState((prev) => ({
      ...prev,
      isPanelOptionsOpen: false,
    }));
  }, []);

  const updateFormOptions = useCallback((options: Partial<FormPrintOptions>) => {
    console.log("📄 Atualizando opções de impressão:", options);
    setFormOptions((prev) => ({ ...prev, ...options }));
  }, []);

  const resetFormOptions = useCallback(() => {
    console.log("📄 Resetando opções de impressão para padrão");
    setFormOptions(DEFAULT_FORM_PRINT_OPTIONS);
  }, []);

  // Controle de Status
  const setStatus = useCallback((status: PrintStatus) => {
    setState((prev) => ({ ...prev, status }));
  }, []);

  const setError = useCallback((error: Error | null) => {
    setState((prev) => ({
      ...prev,
      error,
      status: error ? "error" : prev.status,
    }));
  }, []);

  const resetState = useCallback(() => {
    setState({
      status: "idle",
      error: null,
      documentType: null,
      isPanelOptionsOpen: false,
    });
  }, []);

  const value: PrintContextValue = {
    state,
    formOptions,
    openPrintOptionsPanel,
    closePrintOptionsPanel,
    updateFormOptions,
    resetFormOptions,
    setStatus,
    setError,
    resetState,
  };

  return <PrintContext.Provider value={value}>{children}</PrintContext.Provider>;
};
