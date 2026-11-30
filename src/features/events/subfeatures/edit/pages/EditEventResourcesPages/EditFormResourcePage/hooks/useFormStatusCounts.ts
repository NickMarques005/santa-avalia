import { useMemo } from "react";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";

export interface FormStatusCounts {
  total: number;
  published: number;
  draft: number;
  archived: number;
  closed: number;
}

// Sem endpoint de contagem por status: deriva os totais de 4 buscas leves (limit:1, lendo só o `total`
// da paginação), sem baixar a lista inteira.
export function useFormStatusCounts(eventId: string | null): {
  counts: FormStatusCounts;
  isLoading: boolean;
} {
  const publishedQuery = useListEventForms({ eventId, status: "published", limit: 1 });
  const draftQuery = useListEventForms({ eventId, status: "draft", limit: 1 });
  const archivedQuery = useListEventForms({ eventId, status: "archived", limit: 1 });
  const closedQuery = useListEventForms({ eventId, status: "closed", limit: 1 });

  const counts = useMemo<FormStatusCounts>(() => {
    const published = publishedQuery.data?.total ?? 0;
    const draft = draftQuery.data?.total ?? 0;
    const archived = archivedQuery.data?.total ?? 0;
    const closed = closedQuery.data?.total ?? 0;
    return { total: published + draft + archived + closed, published, draft, archived, closed };
  }, [publishedQuery.data, draftQuery.data, archivedQuery.data, closedQuery.data]);

  return {
    counts,
    isLoading:
      publishedQuery.isLoading || draftQuery.isLoading || archivedQuery.isLoading || closedQuery.isLoading,
  };
}

export default useFormStatusCounts;
