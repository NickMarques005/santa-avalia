import { useCallback, useState } from "react";
import { fetchFormItemsForImportApi } from "@/resources/api/services/forms/formBuilder.api";
import type { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";

// Busca os dados completos (seções/conteúdo) dos forms selecionados pra
// exportação — mesmo endpoint já usado pela sidebar de Importar Questões
// (GET forms/import-items), que já resolve a checagem de acesso (dono OU
// membro do evento) no backend.
export const useFetchFormsForExport = () => {
  const [isFetching, setIsFetching] = useState(false);

  const fetchFormsData = useCallback(async (ids: string[]): Promise<FormWithSections[]> => {
    setIsFetching(true);
    try {
      return await fetchFormItemsForImportApi(ids);
    } finally {
      setIsFetching(false);
    }
  }, []);

  return { isFetching, fetchFormsData } as const;
};
