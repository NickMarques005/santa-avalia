import { useMemo } from "react";
import { useInfiniteRequestQuery } from "@/resources/api/useInfiniteRequestQuery";
import { fetchFormVersionsPage } from "@/resources/api/services/forms/formBuilder.api";
import type { FormBuilderVersionEntry } from "@/features/form-builder/types/form-builder-version.types";

// Histórico de versões restauráveis. `eventId` só pra forms
// `type:"event"` (ver `fetchFormVersionsPage`) — sem ele, a chamada cairia
// na rota genérica de `single` sem checagem de permissão de evento.
export function useFormBuilderVersions(
  formId: string | null,
  eventId?: string | null,
) {
  const query = useInfiniteRequestQuery<FormBuilderVersionEntry>({
    queryKey: ["forms", formId, "versions"],
    fetchPage: (page) => fetchFormVersionsPage(formId as string, page, eventId),
    enabled: !!formId,
  });

  const entries = useMemo(
    () => query.data?.pages.flatMap((page) => page.data) ?? [],
    [query.data],
  );

  return { ...query, entries };
}
