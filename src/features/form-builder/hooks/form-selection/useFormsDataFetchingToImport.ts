import { useState, useCallback, useEffect } from "react";
import { ImportableFormItem } from "@/shared/types/features/form/form.item.types";
import { BuilderEventFolder } from "@/shared/types/features/builder/form-builder-import.types";
import {
  mockFormsToSelect,
  mockEventContainingFormsToSelect,
} from "@/shared/mocks/formsToSelectMockData";

// Hook para gerenciar busca de dados de formulários para importação
export const useFormsDataFetchingToImport = (isOpen: boolean) => {
  const [recentForms, setRecentForms] = useState<ImportableFormItem[]>([]);
  const [eventFolders, setEventFolders] = useState<BuilderEventFolder[]>([]);
  const [isLoadingForms, setIsLoadingForms] = useState(false);

  const fetchRecentForms = useCallback(async () => {
    setIsLoadingForms(true);
    try {
      console.log("[FormsDataFetching] Buscando formulários recentes");

      // TODO: Substituir por chamada real à API
      await new Promise((resolve) => setTimeout(resolve, 800));

      setRecentForms(mockFormsToSelect);
    } catch (error) {
      console.error("[FormsDataFetching] Erro ao buscar formulários:", error);
    } finally {
      setIsLoadingForms(false);
    }
  }, []);

  const fetchEventFolders = useCallback(async () => {
    setIsLoadingForms(true);
    try {
      console.log("[FormsDataFetching] Buscando eventos");

      // TODO: Substituir por chamada real à API
      await new Promise((resolve) => setTimeout(resolve, 800));

      setEventFolders(mockEventContainingFormsToSelect);
    } catch (error) {
      console.error("[FormsDataFetching] Erro ao buscar eventos:", error);
    } finally {
      setIsLoadingForms(false);
    }
  }, []);

  // Fetch inicial ao abrir o painel
  useEffect(() => {
    if (isOpen && recentForms.length === 0) {
      fetchRecentForms();
    }
  }, [isOpen, recentForms.length, fetchRecentForms]);

  return {
    recentForms,
    eventFolders,
    isLoadingForms,
    fetchRecentForms,
    fetchEventFolders,
  };
};
