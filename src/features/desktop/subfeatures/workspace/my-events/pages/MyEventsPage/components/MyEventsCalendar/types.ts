import {
  CalendarEventItem,
  MyEventItem,
  MyEventsAwaitingDateMeta,
} from "@/features/events/types/event.item.types";

export interface MyEventsCalendarProps {
  calendarEvents: CalendarEventItem[];
  awaitingDateEvents: MyEventItem[];
  awaitingDateMeta?: MyEventsAwaitingDateMeta;
  draftsCount?: number;
  isCalendarLoading?: boolean;
  isCalendarFetching?: boolean;
  isAwaitingDateLoading?: boolean;
  onRangeChange: (dateFrom: string, dateTo: string) => void;
}