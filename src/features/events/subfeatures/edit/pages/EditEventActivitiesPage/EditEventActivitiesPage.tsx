import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import styles from "./EditEventActivitiesPage.module.scss";
import pageStyles from "../EditEventPages.module.scss";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import ActivityFilterChips from "./components/ActivityFilterChips";
import EventActivityFeed from "./components/EventActivityFeed";
import { EventActivity } from "@/features/activities/types/activity.types";
import { useEventActivityControls } from "./hooks/useEventActivityControls";
import { useEventActivityActions } from "./hooks/useEventActivityActions";
import { useEventActivityBehavior } from "./hooks/useEventActivityBehavior";
import { useEventActivityResourceNavigation } from "@/features/activities/hooks/useEventActivityResourceNavigation";
import { groupActivitiesByPeriod } from "./helpers/activityGrouping";
import EventActivityControls from "./components/EventActivityControls";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { LuInbox, LuSearchX } from "react-icons/lu";
import clsx from "clsx";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";
import { formatActivitySummary } from "./helpers/event-activity.helpers";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useActivityLastSeen } from "@/features/activities/hooks/useActivityLastSeen";
import { useActivityProfileNavigation } from "@/features/activities/hooks/useActivityProfileNavigation";

const EditEventActivitiesPage: React.FC = () => {
  const { id = "" } = useParams<{ id: string }>();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event.id || id;

  const {
    periodUnit,
    setPeriodUnit,
    isRangeActive,
    setIsRangeActive,
    anchorDate,
    setAnchorDate,
    scopeFilter,
    setScopeFilter,
    showUnreadOnly,
    setShowUnreadOnly,
    unreadInScopeCount,
    sortOrder,
    setSortOrder,
    scopeCounts,
    totalInTimeRange,
    isStatsLoading,
    startDate,
    endDate,
    view,
    setView,
  } = useEventActivityControls(eventId);

  const {
    localActivities,
    isRefreshing,
    isLoadingMore,
    hasMore,
    search,
    debouncedSearch,
    onSearchChange,
    refreshActivities,
    loadMore,
  } = useEventActivityBehavior(
    eventId,
    {
      scope: scopeFilter === "all" ? undefined : scopeFilter,
      unreadOnly: showUnreadOnly,
      sort: sortOrder,
      startDate,
      endDate,
    },
    { pageSize: 20 },
  );

  // Precisa vir antes das actions — o export/mark-as-read dependem de
  // lastSeen pra saber o que é "não lida".
  const { lastSeen, markRead, markAllSeen } = useActivityLastSeen({
    scope: "event",
    eventId,
  });

  const { openActivityResource } = useEventActivityResourceNavigation({ id });
  const { openActorProfile } = useActivityProfileNavigation();

  const groupedActivities = useMemo(
    () => groupActivitiesByPeriod(localActivities),
    [localActivities],
  );

  const handleMarkAsReadRaw = (activity: EventActivity) => {
    markRead(activity.id);
  };

  const handleMarkAllAsReadRaw = () => {
    markAllSeen();
  };

  const {
    handleMarkAllRead,
    handleMarkAsRead,
    handleExport,
    handleOpenResource,
    handleOpenActorProfile,
    confirmationProps,
  } = useEventActivityActions({
    filteredActivities: localActivities,
    lastSeen,
    unreadCount: unreadInScopeCount,
    scopeFilter,
    onMarkAsRead: handleMarkAsReadRaw,
    onMarkAllAsRead: handleMarkAllAsReadRaw,
    onOpenResource: openActivityResource,
    onOpenActorProfile: openActorProfile,
  });

  const hasActiveFilters =
    scopeFilter !== "all" ||
    isRangeActive ||
    showUnreadOnly ||
    Boolean(debouncedSearch);

  if (isStatsLoading) return <EditEventPageSkeleton />;

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <SectionHeader
        title="Atividades do Evento"
        description={formatActivitySummary(
          totalInTimeRange,
          unreadInScopeCount,
          scopeFilter,
        )}
      />

      <EventActivityControls
        periodUnit={periodUnit}
        onPeriodUnitChange={setPeriodUnit}
        isRangeActive={isRangeActive}
        onRangeActiveChange={setIsRangeActive}
        anchorDate={anchorDate}
        onAnchorDateChange={setAnchorDate}
        showUnreadOnly={showUnreadOnly}
        onShowUnreadOnlyChange={setShowUnreadOnly}
        unreadCount={unreadInScopeCount}
        search={search}
        onSearchChange={onSearchChange}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        onExport={handleExport}
        onMarkAllRead={handleMarkAllRead}
        onRefresh={refreshActivities}
        isRefreshing={isRefreshing}
        view={view}
        onViewChange={setView}
      />

      <ActivityFilterChips
        counts={scopeCounts as Record<string, number>}
        total={totalInTimeRange}
        selected={scopeFilter}
        onSelect={setScopeFilter}
      />

      <div className={styles.listContainer}>
        <EventActivityFeed
          view={view}
          groups={groupedActivities}
          activityLastSeen={lastSeen}
          onMarkAsRead={handleMarkAsRead}
          onOpenResource={handleOpenResource}
          onOpenActorProfile={handleOpenActorProfile}
          hasMore={hasMore}
          isLoadingMore={isLoadingMore}
          onLoadMore={loadMore}
          initialLoading={isRefreshing && localActivities.length === 0}
          emptyComponent={
            <EmptyStateFallback
              icon={
                hasActiveFilters ? (
                  <LuSearchX aria-hidden="true" />
                ) : (
                  <LuInbox aria-hidden="true" />
                )
              }
              title="Nenhuma atividade encontrada"
              description={
                hasActiveFilters
                  ? "Não há atividades que correspondam aos filtros selecionados. Tente ajustar os filtros."
                  : "Ainda não há atividades registradas para este evento."
              }
              size="medium"
              variant="minimal"
            />
          }
        />
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default EditEventActivitiesPage;
