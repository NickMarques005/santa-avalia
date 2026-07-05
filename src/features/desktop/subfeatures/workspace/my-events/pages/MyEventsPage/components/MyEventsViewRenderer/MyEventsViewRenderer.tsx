import React from "react";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import MyEventsGrid from "../MyEventsGrid";
import MyEventsList from "../MyEventsList";
import MyEventsCalendar from "../MyEventsCalendar";
import { MyEventsViewRendererProps } from "./types";

const MyEventsViewRenderer: React.FC<MyEventsViewRendererProps> = ({
  viewType,
  events,
  initialLoading,
  hasMore,
  isLoadingMore,
  onLoadMore,
  isFilterActive,
  onSelectEvent,
  calendarEvents,
  awaitingDateEvents,
  awaitingDateMeta,
  draftsCount,
  isCalendarLoading,
  isAwaitingDateLoading,
  onCalendarRangeChange,
}) => {
  const { isMobileLargeDown } = useResponsive();

  switch (viewType) {
    case "list":
      return (
        <MyEventsList
          events={events}
          initialLoading={initialLoading}
          itemHeight={isMobileLargeDown ? 140 : 180}
          hasMore={hasMore}
          isLoadingMore={isLoadingMore}
          onLoadMore={onLoadMore}
          isFilterActive={isFilterActive}
          onSelectEvent={onSelectEvent}
        />
      );

    case "calendar":
      return (
        <MyEventsCalendar
          calendarEvents={calendarEvents}
          awaitingDateEvents={awaitingDateEvents}
          awaitingDateMeta={awaitingDateMeta}
          draftsCount={draftsCount}
          isCalendarLoading={isCalendarLoading}
          isAwaitingDateLoading={isAwaitingDateLoading}
          onRangeChange={onCalendarRangeChange}
        />
      );

    case "grid":
    default:
      return (
        <MyEventsGrid
          events={events}
          initialLoading={initialLoading}
          itemMinWidth={280}
          hasMore={hasMore}
          isLoadingMore={isLoadingMore}
          loadMore={onLoadMore}
          isFilterActive={isFilterActive}
          onSelectEvent={onSelectEvent}
        />
      );
  }
};

export default MyEventsViewRenderer;
