import { useEffect, useRef, useCallback } from "react";
import { useUnsavedData } from "@/app/contexts/global/ui/UnsavedDataContext";

interface UseBuilderInitializeUnsavedDataOptions {
  isFormDirty: boolean; // Se o formulário está dirty (tem alterações não salvas)
  enabled?: boolean; // Se deve habilitar o rastreamento de dados não salvos
}

interface UseBuilderInitializeUnsavedDataReturn {
  markFormAsSaved: () => void; // Marca formulário como salvo (limpa dirty state)
  markFormAsUnsaved: () => void; // Marca formulário como não salvo (dirty)
}

const SOURCE_ID = "form-builder";
const SOURCE_DESCRIPTION = "Form Builder - Edição de Formulário";

// Hook para inicializar rastreamento de dados não salvos no Form Builder
export const useBuilderInitializeUnsavedData = (
  options: UseBuilderInitializeUnsavedDataOptions,
): UseBuilderInitializeUnsavedDataReturn => {
  const { isFormDirty, enabled = true } = options;

  const { registerSource, unregisterSource, setUnsavedData } = useUnsavedData();

  const registeredRef = useRef(false);

  // Registra fonte ao montar
  useEffect(() => {
    if (!enabled) return;

    if (!registeredRef.current) {
      registerSource(SOURCE_ID, SOURCE_DESCRIPTION);
      registeredRef.current = true;
    }

    return () => {
      if (registeredRef.current) {
        unregisterSource(SOURCE_ID);
        registeredRef.current = false;
      }
    };
  }, [enabled, registerSource, unregisterSource]);

  //  Sincroniza dirty state com unsaved data
  useEffect(() => {
    if (!enabled) return;

    setUnsavedData(SOURCE_ID, isFormDirty);
  }, [isFormDirty, enabled, setUnsavedData]);

  // Marca formulário como salvo
  const markFormAsSaved = useCallback(() => {
    setUnsavedData(SOURCE_ID, false);
  }, [setUnsavedData]);

  // Marca formulário como não salvo
  const markFormAsUnsaved = useCallback(() => {
    setUnsavedData(SOURCE_ID, true);
  }, [setUnsavedData]);

  return {
    markFormAsSaved,
    markFormAsUnsaved,
  };
};
