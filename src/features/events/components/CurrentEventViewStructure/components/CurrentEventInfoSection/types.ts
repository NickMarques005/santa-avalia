import type { EventViewData } from "@/shared/types/event/event.view.types";

export type CurrentEventInfoSectionProps = {
  eventView: EventViewData | null;
  isLoading: boolean;
  isSaved?: boolean;
};
