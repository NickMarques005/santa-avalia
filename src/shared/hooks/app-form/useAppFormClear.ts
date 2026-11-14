import { useState, useCallback } from "react";

interface UseAppFormClearOptions {
  onClear: () => void;
  onSuccess?: () => void;
  requireConfirmation?: boolean;
  isPreview?: boolean;
}

interface UseAppFormClearReturn {
  // Estado do modal
  isConfirmationOpen: boolean;
  // Handlers
  openConfirmation: () => void;
  closeConfirmation: () => void;
  handleClear: () => Promise<void>;
  // Estado de loading
  isClearing: boolean;
}

export const useAppFormClear = (
  options: UseAppFormClearOptions
): UseAppFormClearReturn => {
  const {
    onClear,
    onSuccess,
    requireConfirmation = true,
    isPreview = false,
  } = options;

  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const openConfirmation = useCallback(() => {
    if (requireConfirmation) {
      setIsConfirmationOpen(true);
    } else {
      handleClear();
    }
  }, [requireConfirmation]);

  const closeConfirmation = useCallback(() => {
    setIsConfirmationOpen(false);
  }, []);

  const handleClear = useCallback(async () => {
    try {
      setIsClearing(true);
      if (isPreview) {
        // Preview mode: simula delay
        await new Promise((resolve) => setTimeout(resolve, 2500));
        console.log("Preview: Formulário limpo");
      } else {
        // Production mode: pode ter lógica adicional (limpar draft do backend, etc)
        console.log("Limpando formulário...");
      }

      // Executa callback de limpeza
      onClear();

      // Callback de sucesso
      onSuccess?.();

      // Limpou: fecha a confirmação (em erro ela continua aberta para tentar de novo)
      setIsConfirmationOpen(false);

      if (isPreview) {
        console.log("Respostas limpas com sucesso!");
      }
    } catch (error) {
      console.error("Erro ao limpar formulário:", error);
    } finally {
      setIsClearing(false);
    }
  }, [isPreview, onClear, onSuccess]);

  return {
    isConfirmationOpen,
    openConfirmation,
    closeConfirmation,
    handleClear,
    isClearing,
  };
};