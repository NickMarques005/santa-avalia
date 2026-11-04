import React, { useMemo } from "react";
import styles from "./MyActivitiesPage.module.scss";
import { LuInbox, LuSearchX } from "react-icons/lu";
import { useActivityLastSeen } from "@/features/activities/hooks/useActivityLastSeen";
import { useMyActivityBehavior } from "./hooks/useMyActivityBehavior";
import { useMyActivityControls } from "./hooks/useMyActivityControls";
import { useMyActivityActions } from "./hooks/useMyActivityActions";
import { useMyActivityResourceNavigation } from "./hooks/useMyActivityResourceNavigation";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import MyActivityHeaderStats from "./components/MyActivityHeaderStats";
import MyActivityTypeFilterCards from "./components/MyActivityTypeFilterCards";
import MyActivityControls from "./components/MyActivityControls";
import MyActivityFeed from "./components/MyActivityFeed";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { Activity } from "@/features/activities/types/activity.types";
import { useActivityProfileNavigation } from "@/features/activities/hooks/useActivityProfileNavigation";
import { useMarkUserActivityRead } from "@/features/activities/services/useMarkUserActivityRead.api";
import { groupActivitiesByPeriod } from "@/features/activities/helpers/activityGrouping.helpers";

const MyActivitiesPage: React.FC = () => {
  const {
    entityFilter,
    setEntityFilter,
    showUnreadOnly,
    setShowUnreadOnly,
    sortOrder,
    setSortOrder,
    entityCounts,
    total,
    unreadCount,
    todayCount,
    lastActivityAt,
    view,
    setView,
    periodUnit,
    setPeriodUnit,
    isRangeActive,
    setIsRangeActive,
    anchorDate,
    setAnchorDate,
    startDate,
    endDate,
    isLoadingStats,
  } = useMyActivityControls();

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
  } = useMyActivityBehavior(
    {
      scope: entityFilter === "all" ? undefined : entityFilter,
      unreadOnly: showUnreadOnly,
      sort: sortOrder,
      startDate,
      endDate,
    },
    { pageSize: 20 },
  );

  const { lastSeen, markRead, markAllSeen } = useActivityLastSeen({ scope: "global" });
  const markUserActivityRead = useMarkUserActivityRead();

  const { openActivityResource } = useMyActivityResourceNavigation();
  const { openActorProfile } = useActivityProfileNavigation();

  const groupedActivities = useMemo(
    () => groupActivitiesByPeriod(localActivities),
    [localActivities],
  );

  const handleMarkAsReadRaw = (activity: Activity) => {
    if (activity.activityType === "user") {
      markUserActivityRead.mutate({ id: activity.id });
      return;
    }
    markRead(activity.id);
  };

  const handleMarkAllAsReadRaw = () => {
    // scope:"global" já faz cascade pra UserActivity.isRead=true no backend.
    markAllSeen();
  };

  const {
    handleMarkAllRead,
    handleMarkAsRead,
    handleExport,
    handleOpenResource,
    handleOpenActorProfile,
    confirmationProps,
  } = useMyActivityActions({
    filteredActivities: localActivities,
    unreadCount,
    onMarkAsRead: handleMarkAsReadRaw,
    onMarkAllAsRead: handleMarkAllAsReadRaw,
    onOpenResource: openActivityResource,
    onOpenActorProfile: openActorProfile,
  });

  const hasActiveFilters =
    entityFilter !== "all" || showUnreadOnly || Boolean(debouncedSearch);

  if (isLoadingStats) {
    return <PageSkeleton stats={4} sections={[72, 48]} content="list" />;
  }

  return (
    <>
      <MyActivityHeaderStats
        total={total}
        unread={unreadCount}
        today={todayCount}
        lastActivityAt={lastActivityAt}
      />

      <MyActivityTypeFilterCards
        counts={entityCounts as Record<string, number>}
        total={total}
        selected={entityFilter}
        onSelect={setEntityFilter}
      />

      <MyActivityControls
        search={search}
        onSearchChange={onSearchChange}
        showUnreadOnly={showUnreadOnly}
        onShowUnreadOnlyChange={setShowUnreadOnly}
        unreadCount={unreadCount}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        onExport={handleExport}
        onMarkAllRead={handleMarkAllRead}
        onRefresh={refreshActivities}
        isRefreshing={isRefreshing}
        view={view}
        onViewChange={setView}
        periodUnit={periodUnit}
        onPeriodUnitChange={setPeriodUnit}
        isRangeActive={isRangeActive}
        onRangeActiveChange={setIsRangeActive}
        anchorDate={anchorDate}
        onAnchorDateChange={setAnchorDate}
      />

      <div className={styles.listContainer}>
        <MyActivityFeed
          view={view}
          groups={groupedActivities}
          activityLastSeen={lastSeen}
          onActivityClick={() => {}}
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
                  ? "Não há atividades que correspondam aos filtros selecionados."
                  : "Você ainda não tem atividades registradas."
              }
              size="medium"
              variant="minimal"
            />
          }
        />
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default MyActivitiesPage;
