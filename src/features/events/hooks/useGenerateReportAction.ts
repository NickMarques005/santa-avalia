import { isEventFinished } from "@/shared/types/event/event.structure.types";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useOpenGenerateReport } from "@/features/reports/hooks/useOpenGenerateReport";
import { eventReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";

// Ação "Gerar/Agendar relatório" da aba Relatórios, compartilhada entre o header (desktop) e a
// toolbar mobile. Gera na hora com o evento encerrado/concluído e só agenda antes disso; evento
// cancelado não gera nem agenda ("ao encerrar" nunca dispararia) — nesse caso devolve null.
export const useGenerateReportAction = (): { label: string; onClick: () => void } | null => {
  const { currentEvent } = useCurrentEditEvent();
  const openGenerateReport = useOpenGenerateReport();
  const event = currentEvent?.event;
  const status = event?.status;

  if (!event || !status || status === "cancelled") return null;
  return {
    label: isEventFinished(status) ? "Gerar relatório" : "Agendar relatório",
    onClick: () => openGenerateReport(eventReportOrigin(event)),
  };
};
