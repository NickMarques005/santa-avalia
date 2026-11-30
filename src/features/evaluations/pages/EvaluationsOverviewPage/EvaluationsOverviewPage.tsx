import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import React, { useEffect, useMemo, useState } from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import EvaluationsOverviewHeader from "./components/EvaluationsOverviewHeader";
import EvaluationsOverviewDashboard from "./components/EvaluationsOverviewDashboard";
import ContinueEvaluationsSection from "./components/ContinueEvaluationsSection";
import EvaluationsOverviewControls from "./components/EvaluationsOverviewControls";
import EvaluationsRenderer from "./components/EvaluationsRenderer";
import LiveEvaluationsBanner from "./components/LiveEvaluationsBanner";
import { useEvaluationsOverviewControls } from "./hooks/useEvaluationsOverviewControls";
import { useEvaluationsOverviewActions } from "./hooks/useEvaluationsOverviewActions";
import { useEvaluationsOverviewBehavior } from "./hooks/useEvaluationOverviewBehavior";
import { useGetMyEvaluations } from "@/features/evaluations/services/useGetMyEvaluations.api";
import { useGetEvaluationsOverviewBanner } from "@/features/evaluations/services/useGetEvaluationsOverview.api";
import { toActiveEvaluationItem } from "@/features/evaluations/helpers/evaluationListMapper.helpers";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";
import ScreenContent from "@/shared/components/composition/screen/ScreenFrame/ScreenContent";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import type { EvaluationOverviewBannerItem } from "@/features/evaluations/types/evaluation.overview.types";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";

const EVALUATIONS_PAGE_SIZE = GRID_PAGE_SIZE;
// "Continue de onde parou": as mais recentes entre as em andamento.
const CONTINUE_SECTION_LIMIT = 12;

const EvaluationsOverviewPage: React.FC = () => {
  // Fonte única da página: as avaliações do usuário (API real). Filtros, ordenação, contagens e o resumo do topo são
  // calculados sobre essa mesma lista, no cliente.
  const feed = useGetMyEvaluations();

  const {
    localEvaluations,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    refresh,
  } = useEvaluationsOverviewBehavior({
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
  } = useEvaluationsOverviewControls(localEvaluations, debouncedSearch);

  const continueItems = useMemo(
    () =>
      localEvaluations
        .filter(
          (evaluation) =>
            evaluation.status === "in_progress" && !evaluation.discarded,
        )
        .sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        )
        .slice(0, CONTINUE_SECTION_LIMIT)
        .map(toActiveEvaluationItem),
    [localEvaluations],
  );

  const { handleExportCSV, handleGenerateReport } =
    useEvaluationsOverviewActions({ filteredEvaluations });

  const { navigateToMakeEvaluation, navigateToViewEvaluation } =
    useEvaluationNavigation();
  const { navigateToEventLiveRoot, navigateToEventView } = useEventNavigation();

  // Banner: eventos em andamento / recém-encerrados / prestes a começar — agregado de todos os avaliadores (API).
  const banner = useGetEvaluationsOverviewBanner();
  const bannerItems = banner.data?.items;
  // Só habilita o "Ver pendentes" onde o usuário tem avaliações abertas (o filtro age sobre a lista dele).
  const pendingEventIds = useMemo(
    () =>
      new Set(
        localEvaluations
          .filter((e) => (e.status === "available" || e.status === "overdue" || e.status === "in_progress") && !e.discarded)
          .map((e) => e.eventId),
      ),
    [localEvaluations],
  );

  // "Ver pendentes": isola o evento e mostra as abertas (as ainda não iniciadas primeiro, senão as em andamento).
  const handleViewPending = (item: EvaluationOverviewBannerItem) => {
    const hasStatus = (status: EvaluationStatus) =>
      localEvaluations.some((e) => e.eventId === item.eventId && e.status === status && !e.discarded);
    setEventFilter([item.eventId]);
    setStatusFilter(hasStatus("overdue") ? "overdue" : hasStatus("available") ? "available" : "in_progress");
  };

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

  const isInitialLoading = useInitialLoading(feed, banner);

  const hasActiveFilters =
    statusFilter !== "all" ||
    periodFilter !== "any" ||
    eventFilter.length > 0 ||
    Boolean(debouncedSearch);

  if (isInitialLoading) {
    return (
      <ScreenFrame bodyVariant="custom">
        <EvaluationsOverviewHeader />
        <ScreenContent>
          <PageSkeleton
            sections={[96, 380, 48]}
            content={<EvaluationsRenderer view={view} evaluations={[]} hasActiveFilters={false} isLoading currentPage={1} totalPages={1} onPageChange={() => {}} />}
          />
        </ScreenContent>
      </ScreenFrame>
    );
  }

  return (
    <ScreenFrame bodyVariant="custom">
      <EvaluationsOverviewHeader />
      <ScreenContent>
        <LiveEvaluationsBanner
          items={bannerItems ?? []}
          pendingEventIds={pendingEventIds}
          onViewPending={handleViewPending}
          onViewEvent={(item) =>
            item.phase === "in_progress" ? navigateToEventLiveRoot(item.eventId) : navigateToEventView(item.eventId)
          }
        />

        <EvaluationsOverviewDashboard />

        <ContinueEvaluationsSection
          items={continueItems}
          onResume={(item) => navigateToMakeEvaluation(item.id)}
          onViewAll={() => setStatusFilter("in_progress")}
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
          onRefresh={refresh}
          isRefreshing={isRefreshing}
          onExportCSV={handleExportCSV}
          onGenerateReport={handleGenerateReport}
        />

        <EvaluationsRenderer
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
      </ScreenContent>
    </ScreenFrame>
  );
};

export default EvaluationsOverviewPage;
