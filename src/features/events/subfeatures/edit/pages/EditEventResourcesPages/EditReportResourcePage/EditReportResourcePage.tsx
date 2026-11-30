import React, { useEffect, useState } from "react";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";
import { GridPaginationModel } from "@mui/x-data-grid";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useOpenGenerateReport } from "@/features/reports/hooks/useOpenGenerateReport";
import { eventReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";
import ResourceStatsBar from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceStatsBar";
import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import useListReports from "@/features/reports/services/useListReports.api";
import useReportCounts from "@/features/reports/services/useReportCounts.api";
import { useReportListControls } from "@/features/reports/hooks/useReportListControls";
import ReportShareLinkFloatingPanel from "@/features/reports/components/ReportShareLinkFloatingPanel";
import EventReportSchedulesSection from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/EventReportSchedulesSection/EventReportSchedulesSection";
import EventReportsSection from "./components/EventReportsSection";
import SuggestedReportTemplatesRow from "./components/SuggestedReportTemplatesRow";
import { useEventReportActions } from "./hooks/useEventReportActions";
import { useReportStats } from "./hooks/useReportStats";
import styles from "./EditReportResourcePage.module.scss";

const EditReportResourcePage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;
  const eventId = event?.id ?? null;
  const eventStatus = event?.status;

  const controls = useReportListControls();
  const { searchControls, typeFilterControls, formatFilterControls, originFilterControls, sorterControls, viewToggleControls } =
    controls;

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({ page: 0, pageSize: 10 });

  // Volta pra primeira página sempre que busca/filtro/sort mudam — senão sobra uma página que deixou de existir.
  useEffect(() => {
    setPaginationModel((prev) => (prev.page === 0 ? prev : { ...prev, page: 0 }));
  }, [
    searchControls.debouncedSearch,
    typeFilterControls.selected,
    formatFilterControls.selected,
    originFilterControls.selected,
    sorterControls.selected,
  ]);

  // No grid o pageSize é sempre GRID_PAGE_SIZE, pra fechar as linhas.
  const viewMode = viewToggleControls.selected ?? "grid";
  useEffect(() => {
    if (viewMode === "grid" && paginationModel.pageSize !== GRID_PAGE_SIZE) {
      setPaginationModel((prev) => ({ ...prev, pageSize: GRID_PAGE_SIZE, page: 0 }));
    }
  }, [viewMode, paginationModel.pageSize]);

  // Busca, tipo, formato, origem, ordenação e paginação são do servidor (`GET /reports?eventId=`).
  const reportsQuery = useListReports({
    ...controls.listParams,
    eventId: eventId ?? undefined,
    page: paginationModel.page + 1,
    limit: paginationModel.pageSize,
    enabled: !!eventId,
  });
  const items = reportsQuery.data?.data ?? [];
  const total = reportsQuery.data?.total ?? 0;

  const countsQuery = useReportCounts(eventId);
  const stats = useReportStats(countsQuery.data?.data);

  const { actionHandlers, confirmationProps, sharePanelProps } = useEventReportActions();

  // O botão Gerar/Agendar fica no header (ResourceActionsRenderer); aqui só os modelos de partida.
  // Evento cancelado não gera nem agenda.
  const canOpenPanel = !!event && !!eventStatus && eventStatus !== "cancelled";
  const openGenerateReport = useOpenGenerateReport();

  // Os stats do topo dependem das contagens: a página espera a primeira resposta para não montar vazia
  if (useInitialLoading(countsQuery)) return <EditEventPageSkeleton />;

  return (
    <div className={styles.mainColumn}>
      <ResourceStatsBar items={stats} />

      <div className={styles.content}>
        {reportsQuery.isError ? (
          <EmptyStateFallback
            icon="⚠️"
            title="Não foi possível carregar os relatórios."
            description="Verifique sua conexão e tente de novo."
            size="medium"
            variant="boxed"
            cta={
              <Button
                scheme="primary"
                variant="outline"
                loading={reportsQuery.isFetching}
                onClick={() => reportsQuery.refetch()}
              >
                Tentar novamente
              </Button>
            }
          />
        ) : (
          <EventReportsSection
            items={items}
            total={total}
            isLoading={reportsQuery.isLoading}
            controls={controls}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            {...actionHandlers}
          />
        )}

        {eventId && <EventReportSchedulesSection eventId={eventId} />}

        {canOpenPanel && <SuggestedReportTemplatesRow onSelect={(preset) => openGenerateReport(eventReportOrigin(event), { preset })} />}
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
      <ReportShareLinkFloatingPanel {...sharePanelProps} />
    </div>
  );
};

export default EditReportResourcePage;
