import { useInfiniteRequestQuery } from "@/resources/api/useInfiniteRequestQuery";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { ImportableFormItem } from "@/features/form/types/form.item.types";

const DEFAULT_LIMIT = 20;

interface UseImportableRecentFormsArgs {
  search?: string;
  limit?: number;
  enabled?: boolean;
  /** Form atualmente aberto no Form Builder — nunca faz sentido importá-lo pra si mesmo. */
  excludeFormId?: string | null;
}

// Aba "Recentes" do painel de importar formulários — próprios + de eventos
// que o usuário participa, paginado e buscável server-side (GET
// forms/importable-recent). Substitui o mock local (formsToSelectMockData).
export function useImportableRecentForms({
  search,
  limit = DEFAULT_LIMIT,
  enabled = true,
  excludeFormId,
}: UseImportableRecentFormsArgs = {}) {
  return useInfiniteRequestQuery<ImportableFormItem>({
    queryKey: ["forms", "importable-recent", search ?? null, limit, excludeFormId ?? null],
    fetchPage: (page) =>
      fetchPagination<ImportableFormItem>({
        endpoint: MY_FORM_ENDPOINTS.IMPORTABLE_RECENT,
        query: { page, limit, search: search || undefined, excludeFormId: excludeFormId || undefined },
      }),
    enabled,
  });
}
