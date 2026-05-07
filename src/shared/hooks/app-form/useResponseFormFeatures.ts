import { useMemo } from "react";
import { FormSettings } from "@/shared/types/features/form/form-settings.types";
import {
  ResponseFormFeatures,
  extractResponseFormFeatures,
} from "@/shared/types/features/form/form.response.types";

export interface UseResponseFormFeaturesOptions {
  settings?: FormSettings;
  overrides?: Partial<ResponseFormFeatures>;
}

export interface UseResponseFormFeaturesReturn {
  features: ResponseFormFeatures;
}

// Hook para extrair e gerenciar features do response form
export const useResponseFormFeatures = (
  options: UseResponseFormFeaturesOptions = {}
): UseResponseFormFeaturesReturn => {
  const { settings, overrides } = options;

  const features = useMemo<ResponseFormFeatures>(() => {
    // Extrai features das configurações
    const baseFeatures = extractResponseFormFeatures(settings);

    // Aplica overrides se fornecidos
    if (overrides) {
      return {
        ...baseFeatures,
        ...overrides,
      };
    }

    return baseFeatures;
  }, [settings, overrides]);

  return { features };
};