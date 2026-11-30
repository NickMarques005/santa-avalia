import { useMemo } from "react";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import type { ResourceAttentionItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

// Card "Em atenção" da sidebar: os 25 mais recentes do filtro needsAttention do backend + o total real
// do evento (meta.counts.attention).
export function useFormAttentionItems(eventId: string | null): {
  items: ResourceAttentionItem[];
  total: number;
  isLoading: boolean;
} {
  const formsQuery = useListEventForms({ eventId, limit: 25, needsAttention: true });

  const items = useMemo<ResourceAttentionItem[]>(
    () =>
      (formsQuery.data?.data ?? []).map((form) => ({
        id: form.id,
        title: form.title,
        description: form.attentionReasons?.[0]?.message ?? "Formulário com pendências.",
        severity: "warning" as const,
        kind: "form" as const,
        avatarUrl: form.formSnapshotUrl,
      })),
    [formsQuery.data],
  );

  return {
    items,
    total: formsQuery.data?.meta?.counts?.attention ?? formsQuery.data?.total ?? 0,
    isLoading: formsQuery.isLoading,
  };
}

export default useFormAttentionItems;
