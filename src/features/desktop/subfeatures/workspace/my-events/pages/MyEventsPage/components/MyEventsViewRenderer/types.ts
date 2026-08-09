import type {
  MyEventItem,
  CalendarEventItem,
  MyEventsAwaitingDateMeta,
} from "@/features/events/types/event.item.types";

export interface MyEventsViewRendererProps {
  viewType: string | undefined;
  events: MyEventItem[];
  initialLoading: boolean;
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
  isFilterActive: boolean;
  onSelectEvent?: (event: MyEventItem) => void;

  // Calendário
  calendarEvents: CalendarEventItem[];
  awaitingDateEvents: MyEventItem[];
  awaitingDateMeta?: MyEventsAwaitingDateMeta;
  draftsCount?: number;
  isCalendarLoading?: boolean;
  isCalendarFetching?: boolean;
  isAwaitingDateLoading?: boolean;
  onCalendarRangeChange: (dateFrom: string, dateTo: string) => void;
}