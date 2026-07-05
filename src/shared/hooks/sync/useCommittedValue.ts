import { useState, useEffect } from "react";

/**
 * Mantém um "committed value" que só avança para o novo valor
 * depois que o loading termina.
 */
export function useCommittedValue<T>(value: T, loading: boolean): T {
  const [committedValue, setCommittedValue] = useState<T>(value);

  useEffect(() => {
    if (!loading) {
      setCommittedValue(value);
    }
  }, [loading, value]);

  return committedValue;
}