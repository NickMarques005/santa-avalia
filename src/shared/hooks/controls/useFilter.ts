import { useCallback, useEffect, useState } from "react";

interface UseFilterOptionsBase<T> {
  initialValue?: T | string | null;
  allowedValues?: readonly T[] | null;
  storageKey?: string | null;
}

interface UseFilterOptionsRequired<T> extends UseFilterOptionsBase<T> {
  allowUndefined: false;
}

interface UseFilterOptionsOptional<T> extends UseFilterOptionsBase<T> {
  allowUndefined?: true;
}

interface UseFilterReturn<T> {
  selected: T;
  setSelected: (v: T | string | null | undefined) => void;
  onChange: (v: T | string | null | undefined) => void;
  reset: () => void;
}

interface UseFilterReturnOptional<T> {
  selected: T | undefined;
  setSelected: (v: T | string | null | undefined) => void;
  onChange: (v: T | string | null | undefined) => void;
  reset: () => void;
}

// allowUndefined: false → selected é sempre T (nunca undefined)
export function useFilter<T extends string = string>(
  options: UseFilterOptionsRequired<T>,
): UseFilterReturn<T>;
// allowUndefined omitido ou true → selected pode ser undefined
export function useFilter<T extends string = string>(
  options?: UseFilterOptionsOptional<T>,
): UseFilterReturnOptional<T>;
export function useFilter<T extends string = string>({
  initialValue,
  allowedValues,
  storageKey,
  allowUndefined = true,
}: {
  initialValue?: T | string | null;
  allowedValues?: readonly T[] | null;
  storageKey?: string | null;
  allowUndefined?: boolean;
} = {}): UseFilterReturn<T> | UseFilterReturnOptional<T> {
  const readFromStorage = (): T | undefined => {
    if (!storageKey || typeof window === "undefined") return undefined;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return undefined;
      return raw as T;
    } catch {
      return undefined;
    }
  };

  const isAllowed = (v?: T | string | null): boolean => {
    if (v == null) return false;
    if (allowedValues && allowedValues.length > 0) {
      return (allowedValues as readonly string[]).includes(String(v));
    }
    return true; // sem whitelist, aceita qualquer string
  };

  // resolve initial respeitando allowUndefined
  const resolveInitial = (): T | undefined => {
    const stored = readFromStorage();
    if (stored && isAllowed(stored)) return stored as T;
    if (initialValue && isAllowed(initialValue as T)) return initialValue as T;
    if (allowedValues && allowedValues.length > 0) return allowedValues[0];
    // se allowUndefined -> não forçamos fallback
    if (allowUndefined) return undefined;
    // fallback final prático para filtros de "meus eventos"
    return "all" as unknown as T;
  };

  const [selected, setSelectedState] = useState<T | undefined>(() =>
    resolveInitial(),
  );

  // persistência no storage (se configurado)
  useEffect(() => {
    if (!storageKey) return;
    try {
      if (selected != null)
        window.localStorage.setItem(storageKey, selected as string);
      else window.localStorage.removeItem(storageKey);
    } catch {
      /* noop */
    }
  }, [selected, storageKey]);

  const setSelected = useCallback(
    (v: T | string | null | undefined) => {
      if (v == null) {
        // limpar seleção
        if (allowUndefined) {
          setSelectedState(undefined);
        } else {
          // se não permitimos undefined, resetar para resolveInitial() não-undefined
          setSelectedState(resolveInitial());
        }
        return;
      }
      if (!isAllowed(v as T)) {
        console.warn(`[useFilter] valor não permitido: ${String(v)}`);
        return;
      }
      setSelectedState(v as T);
    },
    // intentionally minimal deps to avoid recreate; allowedValues/initialValue are stable in practice.
    [],
  );

  const onChange = useCallback(
    (v: T | string | null | undefined) => setSelected(v as T),
    [setSelected],
  );

  const reset = useCallback(() => setSelectedState(resolveInitial()), []);

  return {
    selected,
    setSelected,
    onChange,
    reset,
  } as UseFilterReturn<T> | UseFilterReturnOptional<T>;
}

export default useFilter;
