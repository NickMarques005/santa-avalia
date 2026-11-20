import { useGetEventById } from "@/features/events/services/useGetMyEventById.api";
import type { CompactPresentation } from "@/features/presentations/types/presentation.types";
import { eventReportOrigin, presentationReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";
import type { ReportOriginSource } from "@/features/reports/types/reportOrigin.types";
import type { ReportOriginRowItem } from "../helpers/reportOriginRow.helpers";

// A origem escolhida no passo 0, com as regras resolvidas. O evento precisa do detalhe (aparência padrão do
// relatório); a apresentação já vem completa na lista.
export function useSelectedReportOrigin(selected: ReportOriginRowItem | null, presentations: CompactPresentation[]) {
  const eventQuery = useGetEventById(selected?.context === "event" ? selected.id : undefined);

  if (!selected) return { origin: null, isLoading: false, isError: false };

  if (selected.context === "presentation") {
    const presentation = presentations.find((candidate) => candidate.id === selected.id);
    return { origin: presentation ? presentationReportOrigin(presentation) : null, isLoading: false, isError: !presentation };
  }

  const origin: ReportOriginSource | null = eventQuery.data ? eventReportOrigin(eventQuery.data) : null;
  return { origin, isLoading: !origin && !eventQuery.isError, isError: eventQuery.isError };
}
