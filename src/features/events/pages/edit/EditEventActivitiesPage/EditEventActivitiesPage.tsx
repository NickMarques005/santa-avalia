import React, { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import styles from "./EditEventActivitiesPage.module.scss";
import pageStyles from "../EditEventPages.module.scss";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import ActivityFilterChips from "./components/ActivityFilterChips";
import EventActivityFeed from "./components/EventActivityFeed";
import { EventActivity } from "@/features/activities/types/activity.types";
import {
  generateMockEditEventActivities,
  mockEditEventActivities,
} from "@/shared/mocks/editEventActivitiesMockData";
import { useEventActivityControls } from "./hooks/useEventActivityControls";
import { useEventActivityActions } from "./hooks/useEventActivityActions";
import { useEventActivityBehavior } from "./hooks/useEventActivityBehavior";
import { useEventActivityResourceNavigation } from "@/features/activities/hooks/useEventActivityResourceNavigation";
import { groupActivitiesByPeriod } from "./helpers/activityGrouping";
import EventActivityControls from "./components/EventActivityControls";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { LuInbox, LuSearchX } from "react-icons/lu";
import clsx from "clsx";
import { formatActivitySummary } from "./helpers/event-activity.helpers";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useCurrentEvent } from "@/features/events/contexts/CurrentEventContext";
import { useActivityLastSeen } from "@/features/activities/hooks/useActivityLastSeen";
import { useActivityProfileNavigation } from "@/features/activities/hooks/useActivityProfileNavigation";

const EditEventActivitiesPage: React.FC = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const { currentEvent } = useCurrentEvent();
  const { user } = useUser();

  const allActivities = useMemo(
    () => [...mockEditEventActivities, ...generateMockEditEventActivities(50)],
    [],
  );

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
  } = useEventActivityBehavior(allActivities, { pageSize: 20 });

  // Precisa vir antes do hook de controle — o toggle "Não lidas" do
  // controls hook depende de lastSeen pra saber o que filtrar.
  const { lastSeen, markSeenUpTo, markAllSeen } = useActivityLastSeen({
    userId: user?.id ?? "",
    scope: "event",
    eventId: currentEvent?.event.id || "",
  });

  const { openActivityResource } = useEventActivityResourceNavigation({ slug });
  const { openActorProfile } = useActivityProfileNavigation();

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
    filteredActivities,
    view,
    setView,
  } = useEventActivityControls(localActivities, debouncedSearch, {
    initialScope: "all",
    activityLastSeen: lastSeen,
  });

  useEffect(() => {
    resetPagination();
  }, [
    periodUnit,
    isRangeActive,
    anchorDate,
    scopeFilter,
    showUnreadOnly,
    debouncedSearch,
    resetPagination,
  ]);

  const visibleActivities = useMemo(
    () => filteredActivities.slice(0, visibleCount),
    [filteredActivities, visibleCount],
  );

  const hasMore = visibleCount < filteredActivities.length;

  const groupedActivities = useMemo(
    () => groupActivitiesByPeriod(visibleActivities),
    [visibleActivities],
  );

  const handleMarkAsReadRaw = (activity: EventActivity) => {
    markSeenUpTo(activity.id, activity.createdAt);
  };

  const handleMarkAllAsReadRaw = () => {
    if (filteredActivities.length === 0) return;
    const latestCreatedAt = filteredActivities.reduce(
      (latest, activity) =>
        new Date(activity.createdAt) > new Date(latest)
          ? activity.createdAt
          : latest,
      filteredActivities[0].createdAt,
    );
    markAllSeen(latestCreatedAt);
  };

  const {
    handleMarkAllRead,
    handleMarkAsRead,
    handleExport,
    handleOpenResource,
    handleOpenActorProfile,
    confirmationProps,
  } = useEventActivityActions({
    filteredActivities,
    unreadCount: unreadInScopeCount,
    scopeFilter,
    onMarkAsRead: handleMarkAsReadRaw,
    onMarkAllAsRead: handleMarkAllAsReadRaw,
    onOpenResource: openActivityResource,
    onOpenActorProfile: openActorProfile,
  });

  const handleActivityClick = (activity: EventActivity) => {
    console.log("Activity clicked:", activity);
  };

  const hasActiveFilters =
    scopeFilter !== "all" ||
    isRangeActive ||
    showUnreadOnly ||
    Boolean(debouncedSearch);

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <SectionHeader
        title="Atividades do Evento"
        description={formatActivitySummary(
          filteredActivities.length,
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
        counts={scopeCounts}
        total={totalInTimeRange}
        selected={scopeFilter}
        onSelect={setScopeFilter}
      />

      <div className={styles.listContainer}>
        <EventActivityFeed
          view={view}
          groups={groupedActivities}
          activityLastSeen={lastSeen}
          onActivityClick={handleActivityClick}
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
