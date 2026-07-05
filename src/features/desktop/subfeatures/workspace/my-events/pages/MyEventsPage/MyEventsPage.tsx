import React from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import { useMyEventsService } from "@/shared/hooks/api/event/useMyEventsService";
import { useMyCalendarEventsService } from "@/shared/hooks/api/event/useMyCalendarEventsService";
import styles from "./MyEventsPage.module.scss";
import { MyEventsHeader } from "./components/MyEventsHeader";
import MyEventsControls from "./components/MyEventsControls";
import MyEventsViewRenderer from "./components/MyEventsViewRenderer";
import { useMyEventControls } from "./hooks/useMyEventControls";

const DEFAULT_PAGE_LIMIT = 10;

const MyEventsPage: React.FC = () => {
  const {
    sorterControls,
    statusFilterControls,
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
    enabled: !isCalendarView, // pausa a listagem paginada enquanto o calendário está ativo
  });

  const {
    calendarEvents,
    awaitingDateEvents,
    awaitingDateMeta,
    isCalendarLoading,
    isAwaitingDateLoading,
    setVisibleRange,
  } = useMyCalendarEventsService({
    search: queryParams.search,
    enabled: isCalendarView,
  });

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <MyEventsHeader />
        <div className={baseStyles.contentBox}>
          <MyEventsControls
            sorterControls={sorterControls}
            filterControls={statusFilterControls}
            viewToggleControls={viewToggleControls}
            searchControls={searchControls}
            updatedFilterControls={updatedFilterControls}
            counts={counts}
          />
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
              isAwaitingDateLoading={isAwaitingDateLoading}
              onCalendarRangeChange={setVisibleRange}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyEventsPage;
