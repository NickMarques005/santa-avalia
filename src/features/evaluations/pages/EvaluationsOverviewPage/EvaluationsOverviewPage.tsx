import React, { useCallback, useEffect, useMemo, useState } from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import EvaluationsOverviewHeader from "./components/EvaluationsOverviewHeader";
import EvaluationOverviewStats from "./components/EvaluationOverviewStats";
import ContinueEvaluationsSection from "./components/ContinueEvaluationsSection";
import EvaluationsOverviewControls from "./components/EvaluationsOverviewControls";
import EvaluationsRenderer from "./components/EvaluationsRenderer";
import { useEvaluationsOverviewControls } from "./hooks/useEvaluationsOverviewControls";
import { useEvaluationsOverviewActions } from "./hooks/useEvaluationsOverviewActions";
import {
  useEvaluationsOverviewFeed,
  type FetchEvaluationsOverviewSummary,
} from "./hooks/useEvaluationsOverviewFeed";
import { generateMockEvaluations } from "@/features/evaluations/mocks/evaluationListMockData";
import { useEvaluationsOverviewBehavior } from "./hooks/useEvaluationOverviewBehavior";
import { mockEvaluationOverviewSummary } from "../../mocks/evaluationOverviewMockData";
import { mockMyActiveEvaluations } from "../../mocks/activeEvaluationMockData";
import ScreenContent from "@/shared/components/composition/screen/ScreenFrame/ScreenContent";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";

const EVALUATIONS_PAGE_SIZE = 20;

const EvaluationsOverviewPage: React.FC = () => {
  const {
    localEvaluations,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    refresh,
  } = useEvaluationsOverviewBehavior(
    useMemo(() => generateMockEvaluations(), []),
  );

  const {
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
    periodFilter,
    setPeriodFilter,
    view,
    setView,
    eventFilter,
    setEventFilter,
    eventOptions,
    statusCounts,
    filteredEvaluations,
  } = useEvaluationsOverviewControls(localEvaluations, debouncedSearch);

  // TODO: substituir por um service real (fetchEvaluationsOverviewSummary)
  // quando estiver pronto — só troca essa função, o hook e o resto da
  // página não mudam.
  const fetchSummaryMock = useCallback<FetchEvaluationsOverviewSummary>(
    async (filters) => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      void filters; // mock ignora filtros por ora
      return mockEvaluationOverviewSummary;
    },
    [],
  );

  const {
    summary,
    isLoading: isSummaryLoading,
    refetch: refetchSummary,
  } = useEvaluationsOverviewFeed({
    filters: { eventIds: eventFilter, period: periodFilter },
    fetchSummary: fetchSummaryMock,
  });

  const { handleExportCSV, handleGenerateReport, handleViewStats } =
    useEvaluationsOverviewActions({ filteredEvaluations });

  const { navigateToMakeEvaluation, navigateToViewEvaluation } = useEvaluationNavigation();

  const [page, setPage] = useState(0);
  useEffect(
    () => setPage(0),
    [statusFilter, sortOrder, periodFilter, eventFilter, debouncedSearch],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEvaluations.length / EVALUATIONS_PAGE_SIZE),
  );
  const pageEvaluations = useMemo(
    () =>
      filteredEvaluations.slice(
        page * EVALUATIONS_PAGE_SIZE,
        page * EVALUATIONS_PAGE_SIZE + EVALUATIONS_PAGE_SIZE,
      ),
    [filteredEvaluations, page],
  );

  const hasActiveFilters =
    statusFilter !== "all" ||
    periodFilter !== "any" ||
    eventFilter.length > 0 ||
    Boolean(debouncedSearch);

  const handleRefreshAll = () => {
    refresh();
    refetchSummary();
  };

  return (
    <ScreenFrame bodyVariant="custom">
      <EvaluationsOverviewHeader />
      <ScreenContent>
        {summary && <EvaluationOverviewStats summary={summary} />}

        <ContinueEvaluationsSection
          items={mockMyActiveEvaluations}
          onResume={(item) => navigateToMakeEvaluation(item.id)}
          onViewAll={() => setStatusFilter("paused")}
        />

        <EvaluationsOverviewControls
          search={search}
          onSearchChange={onSearchChange}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
          periodFilter={periodFilter}
          onPeriodFilterChange={setPeriodFilter}
          eventOptions={eventOptions}
          eventFilter={eventFilter}
          onEventFilterChange={setEventFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          statusCounts={statusCounts}
          totalCount={localEvaluations.length}
          view={view}
          onViewChange={setView}
          onRefresh={handleRefreshAll}
          isRefreshing={isRefreshing || isSummaryLoading}
          onExportCSV={handleExportCSV}
          onGenerateReport={handleGenerateReport}
          onViewStats={handleViewStats}
        />

        <EvaluationsRenderer
          view={view}
          evaluations={pageEvaluations}
          hasActiveFilters={hasActiveFilters}
          isLoading={isRefreshing}
          currentPage={page + 1}
          totalPages={totalPages}
          onPageChange={(next) => setPage(next - 1)}
          onEvaluationClick={(e) =>
            e.status === "completed"
              ? navigateToViewEvaluation(e.id)
              : navigateToMakeEvaluation(e.id)
          }
          onExportOne={(e) => console.log("Exportar avaliação", e.id)}
        />
      </ScreenContent>
    </ScreenFrame>
  );
};

export default EvaluationsOverviewPage;
