import React, { useCallback, useEffect, useRef } from "react";
import {
  UnsavedDataContextValue,
  UnsavedDataProviderProps,
  UnsavedDataSource,
} from "./types";
import { UnsavedDataContext } from "./UnsavedDataContext";

/**
 * UnsavedDataProvider
 *
 * Provider global que rastreia múltiplas fontes independentes de dados não salvos
 * e dispara o aviso nativo do browser (beforeunload) quando o usuário tenta fechar
 * a aba ou navegar para fora enquanto alguma fonte tem dados pendentes.
 *
 * É montado uma única vez alto na árvore,
 * pois o listener de beforeunload é global por natureza.
 *
 * Cada feature que queira participar do rastreamento:
 * 1. Chama registerSource(id) ao montar
 * 2. Chama setUnsavedData(id, true/false) conforme o estado muda
 * 3. Chama unregisterSource(id) ao desmontar
 */
export const UnsavedDataProvider: React.FC<UnsavedDataProviderProps> = ({
  children,
  enableBrowserWarning = true,
}) => {
  // Map de fontes: { id: { description, hasUnsavedData } }
  // Ref em vez de state — não precisa re-renderizar quando uma fonte muda;
  // o beforeunload lê o valor atual na hora do evento
  const sourcesRef = useRef<Map<string, UnsavedDataSource>>(new Map());

  // Registra uma nova fonte de dados não salvos
  const registerSource = useCallback(
    (id: string, description?: string) => {
      if (sourcesRef.current.has(id)) {
        return;
      }

      sourcesRef.current.set(id, {
        id,
        description,
        hasUnsavedData: false,
      });

    },
    [],
  );

  // Remove registro de uma fonte
  const unregisterSource = useCallback(
    (id: string) => {
      if (!sourcesRef.current.has(id)) {
        return;
      }

      sourcesRef.current.delete(id);
    },
    [],
  );

  // Atualiza estado de dados não salvos
  const setUnsavedData = useCallback(
    (id: string, hasUnsavedData: boolean) => {
      const source = sourcesRef.current.get(id);

      if (!source) {
        return;
      }

      source.hasUnsavedData = hasUnsavedData;
      // re-set explícito no Map para garantir referência atualizada
      sourcesRef.current.set(id, source);
    },
    [],
  );

  // Verifica se há alguma fonte com dados não salvos
  const hasAnyUnsavedData = useCallback((): boolean => {
    return Array.from(sourcesRef.current.values()).some(
      (source) => source.hasUnsavedData,
    );
  }, []);

  // Retorna lista de fontes com dados não salvos
  const getUnsavedSources = useCallback((): UnsavedDataSource[] => {
    return Array.from(sourcesRef.current.values()).filter(
      (source) => source.hasUnsavedData,
    );
  }, []);

  // Handler para evento beforeunload
  const handleBeforeUnload = useCallback(
    (event: BeforeUnloadEvent) => {
      if (!hasAnyUnsavedData()) {
        return;
      }

      // Previne saída e mostra aviso do navegador
      event.preventDefault();
      event.returnValue = ""; // String vazia obrigatória (Chrome)

      return ""; // Para navegadores mais antigos
    },
    [hasAnyUnsavedData, getUnsavedSources],
  );

  // Registra listener do beforeunload
  // O listener é recriado sempre que handleBeforeUnload muda (estável na prática)
  useEffect(() => {
    if (!enableBrowserWarning) {
      return;
    }

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [enableBrowserWarning, handleBeforeUnload]);

  const contextValue: UnsavedDataContextValue = {
    registerSource,
    unregisterSource,
    setUnsavedData,
    hasAnyUnsavedData,
    getUnsavedSources,
  };

  return (
    <UnsavedDataContext.Provider value={contextValue}>
      {children}
    </UnsavedDataContext.Provider>
  );
};
