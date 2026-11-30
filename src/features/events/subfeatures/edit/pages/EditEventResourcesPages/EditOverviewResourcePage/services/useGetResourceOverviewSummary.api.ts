import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { RESOURCE_OVERVIEW_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type {
  LinkageGapItem,
  ResourceAttentionItem,
  ResourceCompositionEntry,
  ResourceOverviewStats,
} from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export interface ResourceOverviewSummary {
  stats: ResourceOverviewStats;
  composition: ResourceCompositionEntry[];
  linkageGaps: LinkageGapItem[];
  attentionItems: ResourceAttentionItem[];
}

const DEFAULT_SUMMARY: ResourceOverviewSummary = {
  stats: { totalResources: 0, pendingReview: 0, updatedThisWeek: 0, resourceTypesCount: 0 },
  composition: [],
  linkageGaps: [],
  attentionItems: [],
};

// GET events/:eventId/resources/overview — payload único pros stats/Em
// Atenção/Vínculos incompletos/Composição da sidebar (ver
// eventResourceOverview.service.ts no backend). `composition` chega do
// backend como {project,discipline,form} (objeto) — convertida aqui pro
// array ResourceCompositionEntry[] que EventResourceCompositionSectionCard
// já espera.
export function useGetResourceOverviewSummary(eventId: string | null) {
  const query = useRequestQuery<
    Response<{
      stats: ResourceOverviewStats;
      composition: { project: number; discipline: number; form: number; evaluation?: number; report?: number };
      linkageGaps: LinkageGapItem[];
      attentionItems: ResourceAttentionItem[];
    }>
  >(
    ["events", eventId ?? "", "resources", "overview"],
    { endpoint: RESOURCE_OVERVIEW_ENDPOINTS.SUMMARY(eventId ?? ""), method: "GET" },
    { enabled: !!eventId, staleTime: 1000 * 60 * 2 },
  );

  const raw = query.data?.data;
  const data: ResourceOverviewSummary = raw
    ? {
        stats: { ...DEFAULT_SUMMARY.stats, ...raw.stats },
        composition: (
          [
            { kind: "project" as const, count: raw.composition.project },
            { kind: "discipline" as const, count: raw.composition.discipline },
            { kind: "form" as const, count: raw.composition.form },
            { kind: "evaluation" as const, count: raw.composition.evaluation ?? 0 },
            { kind: "report" as const, count: raw.composition.report ?? 0 },
          ]
        ).filter((entry) => entry.count > 0),
        linkageGaps: raw.linkageGaps,
        attentionItems: raw.attentionItems,
      }
    : DEFAULT_SUMMARY;

  return { ...query, data };
}

export default useGetResourceOverviewSummary;
