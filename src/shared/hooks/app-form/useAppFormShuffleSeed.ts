import { useState, useEffect } from "react";

interface UseShuffleSeedOptions {
  formId: string | null;
  isPreview?: boolean;
  persistSeed?: boolean;
}

interface UseShuffleSeedReturn {
  seed: string;
  regenerateSeed: () => void;
}

/**
 * Hook para gerenciar seed de shuffle de questões
 * Garante que o shuffle seja consistente durante a sessão
 */
export const useAppFormShuffleSeed = (
  options: UseShuffleSeedOptions
): UseShuffleSeedReturn => {
  const { formId, isPreview = false, persistSeed = true } = options;

  const generateSeed = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
  };

  const getStorageKey = (): string | null => {
    if (!formId) return null;
    return isPreview
      ? `form-preview-shuffle-${formId}`
      : `form-response-shuffle-${formId}`;
  };

  const [seed, setSeed] = useState<string>(() => {
    // Tenta recuperar seed salvo
    if (persistSeed) {
      const storageKey = getStorageKey();
      if (storageKey) {
        const savedSeed = localStorage.getItem(storageKey);
        if (savedSeed) {
          return savedSeed;
        }
      }
    }

    // Gera novo seed
    return generateSeed();
  });

  // Salva seed quando muda
  useEffect(() => {
    if (persistSeed) {
      const storageKey = getStorageKey();
      if (storageKey) {
        localStorage.setItem(storageKey, seed);
      }
    }
  }, [seed, persistSeed]);

  const regenerateSeed = () => {
    const newSeed = generateSeed();
    setSeed(newSeed);
  };

  return {
    seed,
    regenerateSeed,
  };
};
