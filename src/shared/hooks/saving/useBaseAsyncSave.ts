import { useState, useCallback, useRef, useEffect } from "react";

export interface UseAsyncSaveOptions<T> {
  saveFn: (data: T) => Promise<void>;   // Função de salvamento a ser executada
  onBeforeSave?: (data: T) => boolean | Promise<boolean>; // Callback executado antes de salvar (ex: validação)
  onSuccess?: (data: T) => void;    // Callback executado após salvamento bem-sucedido
  onError?: (error: Error, data: T) => void;    // Callback executado se houver erro
  onFinally?: () => void;   // Callback executado sempre ao final (sucesso ou erro)
  debounceMs?: number;  // Debounce em ms antes de executar (útil para auto-save)
  logErrors?: boolean;  // Se deve logar erros no console
}

export interface UseAsyncSaveReturn<T> {
  save: (data: T) => Promise<void>; // Executa o salvamento
  isSaving: boolean;    // Se está salvando no momento
  error: Error | null;  // Último erro ocorrido
  hasSaved: boolean;    // Se já salvou com sucesso pelo menos uma vez
  clearError: () => void;   // Limpa o erro atual
  reset: () => void;    // Reseta o estado para inicial
}

/**
 * Hook genérico para operações de salvamento assíncrono.
 * Gerencia estados de loading, erro e callbacks.
 */
export function useAsyncSave<T>({
  saveFn,
  onBeforeSave,
  onSuccess,
  onError,
  onFinally,
  debounceMs = 0,
  logErrors = true,
}: UseAsyncSaveOptions<T>): UseAsyncSaveReturn<T> {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [hasSaved, setHasSaved] = useState(false);

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isMountedRef = useRef(true);

  // Cleanup do debounce ao desmontar
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const executeSave = useCallback(
    async (data: T) => {
      try {
        if (!isMountedRef.current) return;

        setIsSaving(true);
        setError(null);

        // 1. Validação pré-salvamento
        if (onBeforeSave) {
          const canProceed = await onBeforeSave(data);
          if (!canProceed) {
            setIsSaving(false);
            return;
          }
        }

        // 2. Executa salvamento
        await saveFn(data);

        // 3. Atualiza estados de sucesso
        if (isMountedRef.current) {
          setHasSaved(true);
          onSuccess?.(data);
        }
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));

        if (isMountedRef.current) {
          setError(error);
          onError?.(error, data);

          if (logErrors) {
            console.error("[useAsyncSave] Error:", error);
          }
        }
      } finally {
        if (isMountedRef.current) {
          setIsSaving(false);
          onFinally?.();
        }
      }
    },
    [saveFn, onBeforeSave, onSuccess, onError, onFinally, logErrors],
  );

  const save = useCallback(
    async (data: T) => {
      // Limpa debounce anterior se existir
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      if (debounceMs > 0) {
        // Com debounce
        debounceTimerRef.current = setTimeout(() => {
          executeSave(data);
        }, debounceMs);
      } else {
        // Sem debounce
        await executeSave(data);
      }
    },
    [executeSave, debounceMs],
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const reset = useCallback(() => {
    setIsSaving(false);
    setError(null);
    setHasSaved(false);
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
  }, []);

  return {
    save,
    isSaving,
    error,
    hasSaved,
    clearError,
    reset,
  };
}

/**
 * Variante do useAsyncSave com auto-save integrado.
 * Salva automaticamente após mudanças, com debounce configurável.
 */
export function useAutoSave<T>(options: UseAsyncSaveOptions<T>) {
  const saveHook = useAsyncSave({
    ...options,
    debounceMs: options.debounceMs ?? 1500, // Default 1.5s para auto-save
  });

  return {
    ...saveHook,
    triggerSave: saveHook.save,
  };
}
