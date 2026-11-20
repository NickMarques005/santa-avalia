import { useCallback, useMemo } from "react";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { useGetEventById } from "@/features/events/services/useGetMyEventById.api";
import { isEventFinished } from "@/features/events/types/event.structure.types";
import { useOpenGenerateReport } from "@/features/reports/hooks/useOpenGenerateReport";
import { eventReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";

interface UseGenerateReportFromEvaluationsParams {
  // A lista que o usuário está vendo (já filtrada) — o evento do relatório é o único evento dela.
  evaluations: { eventId: string }[];
  // Avaliador gerando o relatório das próprias avaliações (RDN §5.1) em vez de um gestor do evento.
  restricted: boolean;
}

// Botão "Gerar relatório" das telas de avaliações: abre o painel global para o evento da lista. A
// geração é sempre de UM evento, então com vários eventos na lista pede para filtrar por um.
export function useGenerateReportFromEvaluations({ evaluations, restricted }: UseGenerateReportFromEvaluationsParams) {
  const { show: showInfo } = useInfoToast();
  const openGenerateReport = useOpenGenerateReport();

  const eventIds = useMemo(() => Array.from(new Set(evaluations.map((evaluation) => evaluation.eventId))), [evaluations]);
  const singleEventId = eventIds.length === 1 ? eventIds[0] : undefined;
  const eventQuery = useGetEventById(singleEventId);

  return useCallback(() => {
    const event = eventQuery.data;

    if (eventIds.length === 0) return showInfo("Não há avaliações na lista para gerar o relatório.");
    if (eventIds.length > 1) return showInfo("Filtre a lista por um evento para gerar o relatório.");
    if (!event) return showInfo("Carregando os dados do evento… tente de novo em instantes.");

    if (restricted) {
      if (!event.settings?.reports?.allowEvaluatorSelfReports) {
        return showInfo("O organizador não liberou relatórios para avaliadores neste evento.");
      }
      // Geração restrita é sempre imediata (sem agendar): só depois do encerramento.
      if (!isEventFinished(event.status)) {
        return showInfo("O relatório fica disponível depois que o evento for encerrado.");
      }
    }

    openGenerateReport(eventReportOrigin(event), { restricted });
  }, [eventQuery.data, eventIds.length, restricted, showInfo, openGenerateReport]);
}
