import type { EventViewData } from "@/features/events/types/event.view.types";

export type CurrentEventInfoSectionProps = {
  eventView: EventViewData | null;
  isLoading: boolean;
  isSaved?: boolean;
};
