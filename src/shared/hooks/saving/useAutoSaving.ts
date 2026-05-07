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
  debug?: boolean; //Se true, mostra logs de debug no console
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
  debug = false,
}: UseAutoSavingOptions) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isSavingRef = useRef(false);
  const mountedRef = useRef(true);

  const log = useCallback(
    (...args: unknown[]) => {
      if (debug) {
        console.log("[useAutoSave]", ...args);
      }
    },
    [debug]
  );

  // Cleanup no unmount
  useEffect(() => {
    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        log("Cleanup: timeout cancelado");
      }
    };
  }, [log]);

  // Lógica principal de auto-save
  useEffect(() => {
    // Não faz nada se disabled, sem mudanças, ou já salvando
    if (!enabled || !hasUnsavedChanges || isSavingRef.current) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
        log(
          "Timeout cancelado (enabled:",
          enabled,
          "changes:",
          hasUnsavedChanges,
          ")"
        );
      }
      return;
    }

    // Cancela timeout anterior
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      log("Timeout anterior cancelado, iniciando novo");
    }

    // Debounce: espera X ms após última mudança
    timeoutRef.current = setTimeout(async () => {
      if (!mountedRef.current) {
        log("Componente desmontado, cancelando save");
        return;
      }

      if (isSavingRef.current) {
        log("Já está salvando, pulando");
        return;
      }

      try {
        isSavingRef.current = true;
        log("Iniciando auto-save...");

        await onSave();

        log("✅ Auto-save concluído");
        onSuccess?.();
      } catch (error) {
        log("❌ Erro no auto-save:", error);
        onError?.(error);
      } finally {
        isSavingRef.current = false;
      }
    }, interval);

    log(`Timeout agendado para ${interval}ms`);

    // Cleanup ao mudar dependências
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [hasUnsavedChanges, enabled, interval, onSave, onSuccess, onError, log]);

  // Retorna função para forçar save imediato
  const forceSave = useCallback(async () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (isSavingRef.current) {
      log("forceSave: já está salvando");
      return;
    }

    try {
      isSavingRef.current = true;
      log("forceSave: iniciando save manual...");

      await onSave();

      log("forceSave: ✅ Save manual concluído");
      onSuccess?.();
    } catch (error) {
      log("forceSave: ❌ Erro:", error);
      onError?.(error);
    } finally {
      isSavingRef.current = false;
    }
  }, [onSave, onSuccess, onError, log]);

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
