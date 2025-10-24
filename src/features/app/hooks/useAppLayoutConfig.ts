import { useOutletContext } from "react-router-dom";
import {
  AppLayoutConfig,
  AppLayoutContext,
  DEFAULT_APP_LAYOUT_CONFIG,
} from "../types/app-layout.types";
import React from "react";

export function useAppLayoutConfig(): AppLayoutContext {
  const context = useOutletContext<AppLayoutContext>();

  if (!context) {
    console.warn(
      "useAppLayoutConfig: Contexto não encontrado. " +
        "Certifique-se de que o componente está dentro de uma rota filha do AppLayout."
    );

    return {
      config: DEFAULT_APP_LAYOUT_CONFIG,
      updateConfig: () => {
        console.warn("updateConfig não disponível fora do AppLayout");
      },
    };
  }

  return context;
}

export function useHideMobileHeader() {
  const { updateConfig } = useAppLayoutConfig();

  React.useEffect(() => {
    updateConfig?.({ hideMobileHeader: true });

    return () => {
      updateConfig?.({ hideMobileHeader: false });
    };
  }, [updateConfig]);
}

export function useCustomLayoutConfig(config: Partial<AppLayoutConfig>) {
  const { updateConfig } = useAppLayoutConfig();

  React.useEffect(() => {
    updateConfig?.(config);

    return () => {
      // Cria um objeto resetConfig apenas com as chaves que foram alteradas
      const resetConfig = Object.keys(config).reduce<Partial<AppLayoutConfig>>(
        (acc, key) => {
          const configKey = key as keyof AppLayoutConfig;
          acc[configKey] = DEFAULT_APP_LAYOUT_CONFIG[configKey];
          return acc;
        },
        {}
      );

      updateConfig?.(resetConfig);
    };
  }, [updateConfig]);
}