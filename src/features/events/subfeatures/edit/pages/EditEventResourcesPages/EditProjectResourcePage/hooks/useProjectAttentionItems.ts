import { useMemo } from "react";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import type { ResourceAttentionItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

// Card "Em atenção" da sidebar: os 25 mais recentes do filtro needsAttention do backend + o total real
// do evento (meta.counts.attention), que alimenta o stat do topo.
export function useProjectAttentionItems(eventId: string | null): {
  items: ResourceAttentionItem[];
  total: number;
  isLoading: boolean;
} {
  const query = useListEventProjects({ eventId, limit: 25, sort: "recent", needsAttention: true });

  const items = useMemo<ResourceAttentionItem[]>(
    () =>
      (query.data?.data ?? []).map((project) => ({
        id: project.id,
        title: project.name,
        description: project.attentionReasons?.[0]?.message ?? "Projeto com pendências.",
        severity: "warning" as const,
        kind: "project" as const,
        avatarUrl: project.avatarUrl,
      })),
    [query.data],
  );

  return {
    items,
    total: query.data?.meta?.counts?.attention ?? query.data?.total ?? 0,
    isLoading: query.isLoading,
  };
}

export default useProjectAttentionItems;
