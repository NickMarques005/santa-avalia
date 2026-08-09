import {
  GlobalSorterValue,
  isValidSorterValue,
} from "@/shared/constants/controls/sorter/sorterMap";
import { useCallback, useEffect, useState } from "react";

interface UseSorterOptionsBase<T> {
  initialValue?: T | string | null;
  allowedValues?: readonly T[] | null;
  storageKey?: string | null;
}

interface UseSorterOptionsRequired<T> extends UseSorterOptionsBase<T> {
  allowUndefined: false;
}

interface UseSorterOptionsOptional<T> extends UseSorterOptionsBase<T> {
  allowUndefined?: true;
}

interface UseSorterReturn<T> {
  selected: T;
  setSelected: (v: T | string | null | undefined) => void;
  onChange: (v: T | string | null | undefined) => void;
  reset: () => void;
}

interface UseSorterReturnOptional<T> {
  selected: T | undefined;
  setSelected: (v: T | string | null | undefined) => void;
  onChange: (v: T | string | null | undefined) => void;
  reset: () => void;
}

// allowUndefined: false → selected é sempre T (nunca undefined)
export function useSorter<T extends string = GlobalSorterValue>(
  options: UseSorterOptionsRequired<T>,
): UseSorterReturn<T>;
// allowUndefined omitido ou true → selected pode ser undefined
export function useSorter<T extends string = GlobalSorterValue>(
  options?: UseSorterOptionsOptional<T>,
): UseSorterReturnOptional<T>;
export function useSorter<T extends string = GlobalSorterValue>({
  initialValue,
  allowedValues,
  storageKey,
  allowUndefined = true,
}: {
  initialValue?: T | string | null;
  allowedValues?: readonly T[] | null;
  storageKey?: string | null;
  allowUndefined?: boolean;
} = {}): UseSorterReturn<T> | UseSorterReturnOptional<T> {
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
    if (allowedValues && allowedValues.length > 0)
      return (allowedValues as readonly string[]).includes(String(v));
    // sem whitelist, valida contra map global (se existir) — se não existir map, aceita qualquer string
    return isValidSorterValue(String(v)) ?? true;
  };

  const resolveInitial = (): T | undefined => {
    const stored = readFromStorage();
    if (stored && isAllowed(stored)) return stored as T;
    if (initialValue && isAllowed(initialValue as T)) return initialValue as T;
    if (allowedValues && allowedValues.length > 0) return allowedValues[0];
    if (allowUndefined) return undefined;
    return "recent" as unknown as T;
  };

  const [selected, setSelectedState] = useState<T | undefined>(() =>
    resolveInitial(),
  );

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
        if (allowUndefined) {
          setSelectedState(undefined);
        } else {
          setSelectedState(resolveInitial());
        }
        return;
      }
      if (!isAllowed(v as T)) {
        console.warn(`[useSorter] valor não permitido: ${String(v)}`);
        return;
      }
      setSelectedState(v as T);
    },
    [allowedValues, allowUndefined],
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
  } as UseSorterReturn<T> | UseSorterReturnOptional<T>;
}

export default useSorter;
