import React from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import { useMyEventsService } from "@/features/events/hooks/useMyEventsService";
import { useMyCalendarEventsService } from "@/features/events/hooks/useMyCalendarEventsService";
import styles from "./MyEventsPage.module.scss";
import { MyEventsHeader } from "./components/MyEventsHeader";
import MyEventsControls from "./components/MyEventsControls";
import LiveEventsBanner from "./components/LiveEventsBanner";
import MyEventsViewRenderer from "./components/MyEventsViewRenderer";
import { useMyEventControls } from "./hooks/useMyEventControls";

const DEFAULT_PAGE_LIMIT = 10;

const MyEventsPage: React.FC = () => {
  const {
    sorterControls,
    statusFilterControls,
    lifecycleFilterControls,
    archiveFilterControls,
    updatedFilterControls,
    viewToggleControls,
    searchControls,
    isFilterActive,
    queryParams,
  } = useMyEventControls();

  const isCalendarView = viewToggleControls.selected === "calendar";

  const {
    events,
    counts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useMyEventsService({
    limit: DEFAULT_PAGE_LIMIT,
    ...queryParams,
    enabled: !isCalendarView,
  });

  const calendarLifecycleStatus =
    lifecycleFilterControls.selected === "all"
      ? undefined
      : lifecycleFilterControls.selected;

  const {
    calendarEvents,
    lifecycleCounts,
    awaitingDateEvents,
    awaitingDateMeta,
    isCalendarLoading,
    isCalendarFetching,
    isAwaitingDateLoading,
    setVisibleRange,
  } = useMyCalendarEventsService({
    status: calendarLifecycleStatus,
    search: queryParams.search,
    enabled: isCalendarView,
  });

  const showInProgress = () => {
    viewToggleControls.onChange("grid");
    statusFilterControls.setSelected("in_progress");
  };

  return (
    <ScreenFrame header={<MyEventsHeader />}>
      <div>
        <LiveEventsBanner onViewAll={showInProgress} />
        <MyEventsControls
          sorterControls={sorterControls}
          filterControls={statusFilterControls}
          lifecycleFilterControls={lifecycleFilterControls}
          archiveFilterControls={archiveFilterControls}
          viewToggleControls={viewToggleControls}
          searchControls={searchControls}
          updatedFilterControls={updatedFilterControls}
          counts={counts}
          lifecycleCounts={lifecycleCounts}
        />
      </div>
      <div className={styles.content}>
        <MyEventsViewRenderer
          viewType={viewToggleControls.selected}
          events={events}
          initialLoading={isLoading && events.length === 0}
          hasMore={!!hasNextPage}
          isLoadingMore={!!isFetchingNextPage}
          onLoadMore={fetchNextPage}
          isFilterActive={isFilterActive}
          calendarEvents={calendarEvents}
          awaitingDateEvents={awaitingDateEvents}
          awaitingDateMeta={awaitingDateMeta}
          draftsCount={counts?.draft}
          isCalendarLoading={isCalendarLoading}
          isCalendarFetching={isCalendarFetching}
          isAwaitingDateLoading={isAwaitingDateLoading}
          onCalendarRangeChange={setVisibleRange}
        />
      </div>
    </ScreenFrame>
  );
};

export default MyEventsPage;
