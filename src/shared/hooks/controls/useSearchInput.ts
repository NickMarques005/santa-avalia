import { useCallback, useState } from "react";
import useDebouncedValue from "../time/delay/useDebounceValue";

interface UseSearchInputProps {
  initialValue?: string;
  onSearchSubmit?: (value: string) => void;
  /**
   * validação básica: apenas permite esse pattern.
   * por padrão aceita letras, números, espaços e alguns sinais comuns (acentos inclusos).
   */
  allowedPattern?: RegExp;
  minLength?: number;
  debounceMs?: number;
  sanitize?: (s: string) => string; // opcional sanitizador
}

export const useSearchInput = ({
  initialValue = "",
  onSearchSubmit,
  allowedPattern = /^[\w\s\-çáéíóúãõàèìòùÀ-ÖØ-öø-ÿ]*$/i,
  minLength = 1,
  debounceMs = 350,
  sanitize,
}: UseSearchInputProps = {}) => {
  const [search, setSearch] = useState(initialValue);

  // valor debounced que vamos expor para queries
  const debouncedSearch = useDebouncedValue(search, debounceMs);

  const validate = useCallback(
    (s: string) => {
      if (!s) return { ok: false, reason: "empty" };
      if (s.trim().length < minLength) return { ok: false, reason: "minLength" };
      if (allowedPattern && !allowedPattern.test(s)) return { ok: false, reason: "invalidChars" };
      return { ok: true as const };
    },
    [allowedPattern, minLength]
  );

  const onSearchChange = useCallback(
    (value: string | React.ChangeEvent<HTMLInputElement>) => {
      const raw = typeof value === "string" ? value : value.target.value;
      const v = sanitize ? sanitize(raw) : raw;
      setSearch(v);
    },
    [sanitize]
  );

  const handleSearch = useCallback(() => {
    if (onSearchSubmit) onSearchSubmit(search);
  }, [onSearchSubmit, search]);

  const clearSearch = useCallback(() => setSearch(""), []);

  const debouncedSanitized = sanitize ? sanitize(debouncedSearch) : debouncedSearch;
  const validation = validate(typeof debouncedSanitized === "string" ? debouncedSanitized.trim() : "");

  return {
    // valores
    search,
    debouncedSearch: debouncedSanitized,

    // controle
    onSearchChange,
    handleSearch,
    clearSearch,
    setSearch,

    // validação
    isQueryValid: validation.ok,
    queryValidationReason: validation.ok ? null : validation.reason,
  };
};