import { useUnsavedData } from "@/app/contexts/global/ui/UnsavedDataContext";
import { useEffect, useCallback, useRef } from "react";

export interface UseUnsavedDataOptions {
  id: string;
  description?: string;
  autoRegister?: boolean
  autoUnregister?: boolean;
}

// Hook para gerenciar dados não salvos de um componente/feature

export const useUnsavedDataHandling = (options: UseUnsavedDataOptions) => {
  const {
    id,
    description,
    autoRegister = true,
    autoUnregister = true,
  } = options;

  const {
    registerSource,
    unregisterSource,
    setUnsavedData: contextSetUnsavedData,
    hasAnyUnsavedData,
    getUnsavedSources,
  } = useUnsavedData();

  // Track se já foi registrado
  const registeredRef = useRef(false);

  // Marca se há dados não salvos
  const setHasUnsavedData = useCallback(
    (hasUnsavedData: boolean) => {
      contextSetUnsavedData(id, hasUnsavedData);
    },
    [id, contextSetUnsavedData]
  );

  // Marca dados como salvos
  const markAsSaved = useCallback(() => {
    setHasUnsavedData(false);
  }, [setHasUnsavedData]);

  // Marca dados como não salvos
  const markAsUnsaved = useCallback(() => {
    setHasUnsavedData(true);
  }, [setHasUnsavedData]);

  // Registra ao montar
  useEffect(() => {
    if (autoRegister && !registeredRef.current) {
      registerSource(id, description);
      registeredRef.current = true;
    }

    return () => {
      if (autoUnregister && registeredRef.current) {
        unregisterSource(id);
        registeredRef.current = false;
      }
    };
  }, [id, description, autoRegister, autoUnregister, registerSource, unregisterSource]);

  return {
    setHasUnsavedData,
    markAsSaved,
    markAsUnsaved,
    hasAnyUnsavedData,
    getUnsavedSources,
  };
};