import {
  CalendarEventItem,
  MyEventItem,
  MyEventsAwaitingDateMeta,
} from "@/shared/types/features/event/event.item.types";

export interface MyEventsCalendarProps {
  calendarEvents: CalendarEventItem[];
  awaitingDateEvents: MyEventItem[];
  awaitingDateMeta?: MyEventsAwaitingDateMeta;
  draftsCount?: number;
  isCalendarLoading?: boolean;
  isAwaitingDateLoading?: boolean;
  onRangeChange: (dateFrom: string, dateTo: string) => void;
}
