// hooks/common/useAutoSave.ts
import { useEffect, useRef, useCallback } from "react";

/**
 * Configuração do hook useAutoSaving
 */
export interface UseAutoSavingOptions {
  hasUnsavedChanges: boolean; //Indica se há mudanças não salvas
  enabled?: boolean; //Se true, habilita o auto-save
  interval?: number; //Intervalo de debounce em milissegundos
  onSave: () => Promise<void> | void; //Função que será chamada para salvar
  onSuccess?: () => void; //Callback executado quando o save é bem-sucedido
  onError?: (error: unknown) => void; //Callback executado quando o save falha
}

/**
 * Hook genérico e reutilizável para auto-save
 */
export const useAutoSaving = ({
  hasUnsavedChanges,
  enabled = true,
  interval = 5000,
  onSave,
  onSuccess,
  onError,
}: UseAutoSavingOptions) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isSavingRef = useRef(false);
  const mountedRef = useRef(true);

  // Cleanup no unmount
  useEffect(() => {
    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Lógica principal de auto-save
  useEffect(() => {
    // Não faz nada se disabled, sem mudanças, ou já salvando
    if (!enabled || !hasUnsavedChanges || isSavingRef.current) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      return;
    }

    // Cancela timeout anterior
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Debounce: espera X ms após última mudança
    timeoutRef.current = setTimeout(async () => {
      if (!mountedRef.current) {
        return;
      }

      if (isSavingRef.current) {
        return;
      }

      try {
        isSavingRef.current = true;

        await onSave();

        onSuccess?.();
      } catch (error) {
        onError?.(error);
      } finally {
        isSavingRef.current = false;
      }
    }, interval);


    // Cleanup ao mudar dependências
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [hasUnsavedChanges, enabled, interval, onSave, onSuccess, onError]);

  // Retorna função para forçar save imediato
  const forceSave = useCallback(async () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (isSavingRef.current) {
      return;
    }

    try {
      isSavingRef.current = true;

      await onSave();

      onSuccess?.();
    } catch (error) {
      onError?.(error);
    } finally {
      isSavingRef.current = false;
    }
  }, [onSave, onSuccess, onError]);

  return {
    /**
     * Força um save imediato, cancelando o debounce
     */
    forceSave,

    /**
     * Indica se um save está em progresso
     */
    isSaving: isSavingRef.current,
  };
};

/**
 * Versão simplificada do hook
 */
export const useSimpleAutoSave = (
  hasUnsavedChanges: boolean,
  onSave: () => Promise<void> | void,
  interval = 5000
) => {
  return useAutoSaving({
    hasUnsavedChanges,
    onSave,
    interval,
  });
};
