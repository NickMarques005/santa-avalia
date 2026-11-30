import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FaChartSimple } from "react-icons/fa6";
import { LuFilePlus } from "react-icons/lu";
import styles from "./ReportsOverviewPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import useListReports from "@/features/reports/services/useListReports.api";
import useReportActions from "@/features/reports/hooks/useReportActions";
import { useReportListControls } from "@/features/reports/hooks/useReportListControls";
import { useFinishedEvents } from "@/features/reports/hooks/useFinishedEvents";
import { buildReportMenuOptions } from "@/features/reports/helpers/buildReportMenuOptions";
import ReportListControls from "@/features/reports/components/ReportListControls";
import ReportShareLinkFloatingPanel from "@/features/reports/components/ReportShareLinkFloatingPanel";
import type { ReportItem } from "@/features/reports/types/report.types";
import ReportsRenderer from "./components/ReportsRenderer";
import HelpButton from "@/features/documentation/components/HelpButton";

const PAGE_SIZE = GRID_PAGE_SIZE;

const ReportsOverviewPage: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const { navigateTo } = useNavigationHelper();
  const controls = useReportListControls();
  const { viewToggleControls, isFilterActive, resetFilters, listParams } = controls;
  const [page, setPage] = useState(1);

  // Qualquer mudança de filtro volta pra primeira página — senão sobra uma
  // página que deixou de existir.
  useEffect(() => {
    setPage(1);
  }, [listParams]);

  const { data, isLoading, isError, refetch, isFetching } = useListReports({
    ...listParams,
    page,
    limit: PAGE_SIZE,
  });

  // Filtro por evento: os eventos em que um relatório pode ter sido gerado (encerrados/concluídos).
  const finishedEvents = useFinishedEvents();
  const eventOptions = useMemo(
    () => finishedEvents.events.map((event) => ({ value: event.id, label: event.name })),
    [finishedEvents.events],
  );

  const { handleDownload, handleShare, handleDelete, confirmationProps, sharePanelProps } = useReportActions();

  const openReport = useCallback(
    (report: ReportItem) => navigateTo(`${CompleteDesktopPaths.LIBRARY_REPORTS}/${report.id}`),
    [navigateTo],
  );

  const getMenuOptions = useCallback(
    (report: ReportItem) =>
      buildReportMenuOptions(report, {
        onView: openReport,
        onDownload: handleDownload,
        onShare: handleShare,
        onDelete: (target) => handleDelete(target),
      }),
    [openReport, handleDownload, handleShare, handleDelete],
  );

  const reports = data?.data ?? [];
  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;

  const renderContent = () => {
    if (isError && !data) {
      return (
        <EmptyStateFallback
          icon={<FaChartSimple />}
          title="Não foi possível carregar os relatórios."
          description="Verifique sua conexão e tente de novo."
          size="small"
          variant="minimal"
          cta={
            <Button scheme="primary" variant="outline" loading={isFetching} onClick={() => refetch()}>
              Tentar novamente
            </Button>
          }
        />
      );
    }

    if (!isLoading && reports.length === 0 && isFilterActive) {
      return (
        <EmptyStateFallback
          icon={<FaChartSimple />}
          title="Nenhum relatório encontrado com esses filtros."
          description="Ajuste a busca ou limpe os filtros para ver todos."
          size="small"
          variant="minimal"
          cta={
            <Button scheme="primary" variant="outline" onClick={resetFilters}>
              Limpar filtros
            </Button>
          }
        />
      );
    }

    return (
      <ReportsRenderer
        view={viewToggleControls.selected ?? "grid"}
        isMobile={isMobileLargeDown}
        reports={reports}
        total={data?.total ?? 0}
        pageSize={PAGE_SIZE}
        isLoading={isLoading}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        onOpenReport={openReport}
        getMenuOptions={getMenuOptions}
        onDownload={handleDownload}
        onShare={handleShare}
      />
    );
  };

  // Aqui se busca, filtra e ordena o que já foi salvo. Gerar um relatório novo abre a página
  // dedicada (`/criar`), onde se escolhe o evento encerrado; compartilhar é por relatório (menu do card/linha).
  return (
    <div className={styles.view}>
      <ReportListControls
        controls={controls}
        totalCount={data?.total ?? 0}
        eventOptions={eventOptions}
        actions={
          <>
            <HelpButton slug="relatorios/introducao" mobileSize="sm" />
            <Button
              leftIcon={LuFilePlus}
              scheme="primary"
              radius="pill"
              onClick={() => navigateTo(CompleteDesktopPaths.LIBRARY_REPORTS_CREATE)}
            >
              Criar relatório
            </Button>
          </>
        }
      />
      {renderContent()}

      <ConfirmationFloatingPanel {...confirmationProps} />
      <ReportShareLinkFloatingPanel {...sharePanelProps} />
    </div>
  );
};

export default ReportsOverviewPage;
