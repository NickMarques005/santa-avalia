import React, { useEffect, useMemo, useState } from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import MyEvaluationsControls from "./components/MyEvaluationsControls";
import { useMyEvaluationsBehavior } from "./hooks/useMyEvaluationsBehavior";
import { useMyEvaluationsControls } from "./hooks/useMyEvaluationsControls";
import { generateMockMyEvaluations } from "./mocks/myEvaluationsMockData";
import { useMyEvaluationsActions } from "./hooks/useMyEvaluationsActions";
import MyEvaluationsRenderer from "./components/MyEvaluationsRenderer/MyEvaluationsRenderer";
import MyEvaluationsHeader from "./components/MyEvaluationsHeader";

const MY_EVALUATIONS_PAGE_SIZE = 20;

const MyEvaluationsPage: React.FC = () => {
  const {
    localEvaluations,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    refresh,
  } = useMyEvaluationsBehavior(useMemo(() => generateMockMyEvaluations(), []));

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
  } = useMyEvaluationsControls(localEvaluations, debouncedSearch);

  const { handleExportCSV, handleGenerateReport, handleViewStats } =
    useMyEvaluationsActions({ filteredEvaluations });

  const [page, setPage] = useState(0);
  useEffect(
    () => setPage(0),
    [statusFilter, sortOrder, periodFilter, eventFilter, debouncedSearch],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEvaluations.length / MY_EVALUATIONS_PAGE_SIZE),
  );
  const pageEvaluations = useMemo(
    () =>
      filteredEvaluations.slice(
        page * MY_EVALUATIONS_PAGE_SIZE,
        page * MY_EVALUATIONS_PAGE_SIZE + MY_EVALUATIONS_PAGE_SIZE,
      ),
    [filteredEvaluations, page],
  );

  const hasActiveFilters =
    statusFilter !== "all" ||
    periodFilter !== "any" ||
    eventFilter.length > 0 ||
    Boolean(debouncedSearch);

  return (
    <ScreenFrame header={<MyEvaluationsHeader />}>
      <MyEvaluationsControls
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
        onRefresh={refresh}
        isRefreshing={isRefreshing}
        onExportCSV={handleExportCSV}
        onGenerateReport={handleGenerateReport}
        onViewStats={handleViewStats}
      />

      <MyEvaluationsRenderer
        view={view}
        evaluations={pageEvaluations}
        hasActiveFilters={hasActiveFilters}
        isLoading={isRefreshing}
        currentPage={page + 1}
        totalPages={totalPages}
        onPageChange={(next) => setPage(next - 1)}
        onEvaluationClick={(e) => console.log("Abrir avaliação", e.id)}
        onExportOne={(e) => console.log("Exportar avaliação", e.id)}
      />
    </ScreenFrame>
  );
};

export default MyEvaluationsPage;
