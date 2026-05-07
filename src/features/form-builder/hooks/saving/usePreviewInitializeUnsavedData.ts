import { useEffect, useRef, useCallback } from "react";
import { useUnsavedData } from "@/app/contexts/global/ui/UnsavedDataContext";

interface UsePreviewInitializeUnsavedDataOptions {
  formId: string | null;    // ID do formulário (para criar source ID único)
  isPreviewDirty: boolean;  // Se o preview está dirty (tem alterações não salvas)
  enabled?: boolean;    // Se deve habilitar o rastreamento
}

interface UsePreviewInitializeUnsavedDataReturn {
  markPreviewAsSaved: () => void;   // Marca preview como salvo (limpa dirty state)
  markPreviewAsUnsaved: () => void; // Marca preview como não salvo (dirty)
}

const SOURCE_PREFIX = "form-preview";
const SOURCE_DESCRIPTION_PREFIX = "Form Preview";

// Hook para inicializar rastreamento de dados não salvos no Preview
export const usePreviewInitializeUnsavedData = (
  options: UsePreviewInitializeUnsavedDataOptions,
): UsePreviewInitializeUnsavedDataReturn => {
  const { formId, isPreviewDirty, enabled = true } = options;

  const { registerSource, unregisterSource, setUnsavedData } = useUnsavedData();

  const registeredRef = useRef(false);
  const currentSourceIdRef = useRef<string | null>(null);

  // Gera source ID único baseado no formId
  const sourceId = formId ? `${SOURCE_PREFIX}-${formId}` : null;
  const sourceDescription = formId
    ? `${SOURCE_DESCRIPTION_PREFIX} - Formulário ${formId}`
    : SOURCE_DESCRIPTION_PREFIX;

  // Registra/atualiza fonte quando formId muda
  useEffect(() => {
    if (!enabled || !sourceId) return;

    // Remove registro anterior se mudou de formulário
    if (
      registeredRef.current &&
      currentSourceIdRef.current &&
      currentSourceIdRef.current !== sourceId
    ) {
      unregisterSource(currentSourceIdRef.current);
      registeredRef.current = false;
    }

    // Registra nova fonte
    if (!registeredRef.current) {
      registerSource(sourceId, sourceDescription);
      registeredRef.current = true;
      currentSourceIdRef.current = sourceId;
    }

    return () => {
      if (registeredRef.current && currentSourceIdRef.current) {
        unregisterSource(currentSourceIdRef.current);
        registeredRef.current = false;
        currentSourceIdRef.current = null;
      }
    };
  }, [enabled, sourceId, sourceDescription, registerSource, unregisterSource]);

  // Sincroniza dirty state com unsaved data
  useEffect(() => {
    if (!enabled || !sourceId) return;

    setUnsavedData(sourceId, isPreviewDirty);
  }, [isPreviewDirty, sourceId, enabled, setUnsavedData]);

  // Marca preview como salvo
  const markPreviewAsSaved = useCallback(() => {
    if (!sourceId) return;
    setUnsavedData(sourceId, false);
  }, [sourceId, setUnsavedData]);

  // Marca preview como não salvo
  const markPreviewAsUnsaved = useCallback(() => {
    if (!sourceId) return;
    setUnsavedData(sourceId, true);
  }, [sourceId, setUnsavedData]);

  return {
    markPreviewAsSaved,
    markPreviewAsUnsaved,
  };
};
