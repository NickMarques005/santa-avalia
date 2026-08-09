import React, { useEffect, useMemo } from "react";
import styles from "./MyActivitiesPage.module.scss";
import { LuInbox, LuSearchX } from "react-icons/lu";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useActivityLastSeen } from "@/features/activities/hooks/useActivityLastSeen";
import { useMyActivityBehavior } from "./hooks/useMyActivityBehavior";
import { useMyActivityControls } from "./hooks/useMyActivityControls";
import { useMyActivityActions } from "./hooks/useMyActivityActions";
import { useMyActivityResourceNavigation } from "./hooks/useMyActivityResourceNavigation";
import MyActivityHeaderStats from "./components/MyActivityHeaderStats";
import MyActivityTypeFilterCards from "./components/MyActivityTypeFilterCards";
import MyActivityControls from "./components/MyActivityControls";
import MyActivityFeed from "./components/MyActivityFeed";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { Activity } from "@/features/activities/types/activity.types";
import { useActivityProfileNavigation } from "@/features/activities/hooks/useActivityProfileNavigation";
import { generateMockMyActivities } from "@/features/activities/mocks/myActivitiesMockData";
import { groupActivitiesByPeriod } from "@/features/activities/helpers/activityGrouping.helpers";

const MyActivitiesPage: React.FC = () => {
  const { user } = useUser();
  const allActivities = useMemo(() => generateMockMyActivities(80), []);

  const {
    localActivities,
    isRefreshing,
    isLoadingMore,
    visibleCount,
    search,
    debouncedSearch,
    onSearchChange,
    refreshActivities,
    loadMore,
    resetPagination,
  } = useMyActivityBehavior(allActivities, { pageSize: 20 });

  const { lastSeen, markSeenUpTo, markAllSeen } = useActivityLastSeen({
    userId: user?.id ?? "",
    scope: "global",
  });

  const { openActivityResource } = useMyActivityResourceNavigation();
  const { openActorProfile } = useActivityProfileNavigation();

  const {
    entityFilter,
    setEntityFilter,
    showUnreadOnly,
    setShowUnreadOnly,
    unreadCount,
    unreadInFilterCount,
    sortOrder,
    setSortOrder,
    entityCounts,
    total,
    filteredActivities,
    view,
    setView,
  } = useMyActivityControls(localActivities, debouncedSearch, {
    activityLastSeen: lastSeen,
  });

  useEffect(() => {
    resetPagination();
  }, [entityFilter, showUnreadOnly, debouncedSearch, resetPagination]);

  const visibleActivities = filteredActivities.slice(0, visibleCount);
  const hasMore = visibleCount < filteredActivities.length;
  const groupedActivities = groupActivitiesByPeriod(visibleActivities);

  const handleMarkAsReadRaw = (activity: Activity) =>
    markSeenUpTo(activity.id, activity.createdAt);
  const handleMarkAllAsReadRaw = () => {
    if (filteredActivities.length === 0) return;
    const latest = filteredActivities.reduce(
      (l, a) => (new Date(a.createdAt) > new Date(l) ? a.createdAt : l),
      filteredActivities[0].createdAt,
    );
    markAllSeen(latest);
  };

  const {
    handleMarkAllRead,
    handleMarkAsRead,
    handleExport,
    handleOpenResource,
    handleOpenActorProfile,
    confirmationProps,
  } = useMyActivityActions({
    filteredActivities,
    unreadCount: unreadInFilterCount,
    onMarkAsRead: handleMarkAsReadRaw,
    onMarkAllAsRead: handleMarkAllAsReadRaw,
    onOpenResource: openActivityResource,
    onOpenActorProfile: openActorProfile,
  });

  const hasActiveFilters =
    entityFilter !== "all" || showUnreadOnly || Boolean(debouncedSearch);

  return (
    <>
      <MyActivityHeaderStats
        total={total}
        unread={unreadCount}
        today={
          localActivities.filter((a) => {
            const d = new Date();
            d.setHours(0, 0, 0, 0);
            return new Date(a.createdAt) >= d;
          }).length
        }
        lastActivityAt={localActivities[0]?.createdAt ?? null}
      />

      <MyActivityTypeFilterCards
        counts={entityCounts}
        total={total}
        selected={entityFilter}
        onSelect={setEntityFilter}
      />

      <MyActivityControls
        search={search}
        onSearchChange={onSearchChange}
        showUnreadOnly={showUnreadOnly}
        onShowUnreadOnlyChange={setShowUnreadOnly}
        unreadCount={unreadInFilterCount}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        onExport={handleExport}
        onMarkAllRead={handleMarkAllRead}
        onRefresh={refreshActivities}
        isRefreshing={isRefreshing}
        view={view}
        onViewChange={setView}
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
