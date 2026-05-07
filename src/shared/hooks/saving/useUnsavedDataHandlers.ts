import { useCallback } from "react";
import { useUnsavedData } from "@/app/contexts/global/ui/UnsavedDataContext";

// Hook para acessar handlers de dados não salvos
export const useUnsavedDataHandlers = () => {
  const {
    setUnsavedData,
    hasAnyUnsavedData,
    getUnsavedSources,
  } = useUnsavedData();

  //Marca uma fonte específica como salva
  const markAsSaved = useCallback(
    (sourceId: string) => {
      setUnsavedData(sourceId, false);
    },
    [setUnsavedData]
  );

  //Marca uma fonte específica como não salva
  const markAsUnsaved = useCallback(
    (sourceId: string) => {
      setUnsavedData(sourceId, true);
    },
    [setUnsavedData]
  );

  //Atualiza estado de uma fonte
  const setHasUnsavedData = useCallback(
    (sourceId: string, hasUnsavedData: boolean) => {
      setUnsavedData(sourceId, hasUnsavedData);
    },
    [setUnsavedData]
  );

  return {
    markAsSaved, // Marca fonte como salva
    markAsUnsaved, // Marca fonte como não salva
    setHasUnsavedData, // Atualiza estado de uma fonte
    hasAnyUnsavedData, // Verifica se há qualquer fonte com dados não salvos
    getUnsavedSources, // Retorna lista de fontes com dados não salvos
  };
};