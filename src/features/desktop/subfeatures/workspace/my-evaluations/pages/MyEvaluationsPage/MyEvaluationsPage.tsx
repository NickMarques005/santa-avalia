import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import React, { useEffect, useMemo, useState } from "react";
import { useGetMyEvaluations } from "@/features/evaluations/services/useGetMyEvaluations.api";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import MyEvaluationsControls from "./components/MyEvaluationsControls";
import { useMyEvaluationsBehavior } from "./hooks/useMyEvaluationsBehavior";
import { useMyEvaluationsControls } from "./hooks/useMyEvaluationsControls";
import { useMyEvaluationsActions } from "./hooks/useMyEvaluationsActions";
import MyEvaluationsRenderer from "./components/MyEvaluationsRenderer/MyEvaluationsRenderer";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import MyEvaluationsHeader from "./components/MyEvaluationsHeader";
import MyCurrentEvaluationsSection from "./components/MyCurrentEvaluationsSection";
import { useGetMyEvaluationsSection } from "@/features/evaluations/services/useGetMyEvaluationsSection.api";

const MY_EVALUATIONS_PAGE_SIZE = GRID_PAGE_SIZE;

const MyEvaluationsPage: React.FC = () => {
  const feed = useGetMyEvaluations();
  const { section, isLoading: isLoadingSection } = useGetMyEvaluationsSection();
  const { navigateToMakeEvaluation, navigateToViewEvaluation } =
    useEvaluationNavigation();

  const {
    localEvaluations,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    refresh,
  } = useMyEvaluationsBehavior({
    evaluations: feed.evaluations,
    isRefreshing: feed.isFetching,
    onRefresh: feed.refetch,
  });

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

  const { handleExportCSV, handleGenerateReport } =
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

  if (isLoadingSection) {
    return (
      <ScreenFrame header={<MyEvaluationsHeader />}>
        <PageSkeleton
          sections={[200, 48]}
          content={<MyEvaluationsRenderer view={view} evaluations={[]} hasActiveFilters={false} isLoading currentPage={1} totalPages={1} onPageChange={() => {}} />}
        />
      </ScreenFrame>
    );
  }

  return (
    <ScreenFrame header={<MyEvaluationsHeader />}>
      <MyCurrentEvaluationsSection
        section={section}
        onShowStatus={setStatusFilter}
      />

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
      />

      <MyEvaluationsRenderer
        view={view}
        evaluations={pageEvaluations}
        hasActiveFilters={hasActiveFilters}
        isLoading={feed.isLoading}
        currentPage={page + 1}
        totalPages={totalPages}
        onPageChange={(next) => setPage(next - 1)}
        onEvaluationClick={(e) =>
          e.status === "completed"
            ? navigateToViewEvaluation(e.id)
            : navigateToMakeEvaluation(e.id)
        }
      />
    </ScreenFrame>
  );
};

export default MyEvaluationsPage;
