import { useState, useCallback } from "react";

export interface UseViewToggleOptions<T extends string> {
  initialValue?: T;
}

export function useViewToggle<T extends string>({
  initialValue,
}: UseViewToggleOptions<T>) {
  const [selected, setSelected] = useState<T | undefined>(initialValue);

  const onChange = useCallback((newValue: T) => {
    setSelected(newValue);
  }, []);

  return {
    selected,
    onChange,
  };
}
