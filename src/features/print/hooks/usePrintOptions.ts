import { DEFAULT_FORM_PRINT_OPTIONS, FormPrintOptions } from "@/shared/types/features/form/form-print.types";
import { useState, useCallback, useEffect } from "react";

// const STORAGE_KEY = "form-print-options";

// Hook para gerenciar opções de impressão
// Persiste as preferências do usuário em memória (pode ser expandido para localStorage)
export const usePrintOptions = () => {
  const [options, setOptions] = useState<FormPrintOptions>(
    DEFAULT_FORM_PRINT_OPTIONS
  );

  // Carrega opções salvas (se existirem)
  useEffect(() => {
    try {
      // Nota: localStorage não funciona em artifacts, mas você pode implementar
      // quando integrar no projeto real
      // const saved = localStorage.getItem(STORAGE_KEY);
      // if (saved) {
      //   setOptions(JSON.parse(saved));
      // }
    } catch (error) {
      console.error("Erro ao carregar opções de impressão", error);
    }
  }, []);

  // Atualiza opções
  const updateOptions = useCallback((updates: Partial<FormPrintOptions>) => {
    setOptions((prev) => {
      const newOptions = { ...prev, ...updates };

      // Salva no localStorage (descomente quando integrar)
      // try {
      //   localStorage.setItem(STORAGE_KEY, JSON.stringify(newOptions));
      // } catch (error) {
      //   console.error("Erro ao salvar opções de impressão", error);
      // }

      return newOptions;
    });
  }, []);

  // Reseta para padrão
  const resetOptions = useCallback(() => {
    setOptions(DEFAULT_FORM_PRINT_OPTIONS);

    // Remove do localStorage (descomente quando integrar)
    // try {
    //   localStorage.removeItem(STORAGE_KEY);
    // } catch (error) {
    //   console.error("Erro ao resetar opções de impressão", error);
    // }
  }, []);

  // Alterna opção booleana
  const toggleOption = useCallback((key: keyof FormPrintOptions) => {
    setOptions((prev) => {
      if (typeof prev[key] === "boolean") {
        return { ...prev, [key]: !prev[key] };
      }
      return prev;
    });
  }, []);

  return {
    options,
    updateOptions,
    resetOptions,
    toggleOption,
  };
};
