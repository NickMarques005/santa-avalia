import { useCallback, useState } from "react";

export const useMultiLoading = <T extends string | number>() => {
  const [loadingMap, setLoadingMap] = useState<Record<T, boolean>>({} as Record<T, boolean>);

  const setSpecificLoading = useCallback((key: T, value: boolean) => {
  setLoadingMap(prev => ({ ...prev, [key]: value }));
}, []);

  const isSpecificLoading = (key: T): boolean => {
    return !!loadingMap[key];
  };

  return {
    isSpecificLoading,
    setSpecificLoading,
  };
};