import { useInfiniteRequestQuery } from "@/resources/api/useInfiniteRequestQuery";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { BuilderEventFolder } from "@/features/form-builder/types/form-builder-import.types";

const DEFAULT_LIMIT = 10;

interface UseImportableEventFoldersArgs {
  search?: string;
  limit?: number;
  enabled?: boolean;
  /** Form atualmente aberto no Form Builder — nunca faz sentido importá-lo pra si mesmo. */
  excludeFormId?: string | null;
}

// Aba "Eventos" do painel de importar formulários — eventos do usuário
// paginados, cada um com um preview (top N mais recentes) de forms +
// formsCount total (GET forms/importable-events). Substitui o mock local
// (formsToSelectMockData). Formulários além do preview de um evento
// expandido são paginados via useListEventForms (endpoint já existente).
export function useImportableEventFolders({
  search,
  limit = DEFAULT_LIMIT,
  enabled = true,
  excludeFormId,
}: UseImportableEventFoldersArgs = {}) {
  return useInfiniteRequestQuery<BuilderEventFolder>({
    queryKey: ["forms", "importable-events", search ?? null, limit, excludeFormId ?? null],
    fetchPage: (page) =>
      fetchPagination<BuilderEventFolder>({
        endpoint: MY_FORM_ENDPOINTS.IMPORTABLE_EVENTS,
        query: { page, limit, search: search || undefined, excludeFormId: excludeFormId || undefined },
      }),
    enabled,
  });
}
