import type { EventViewData } from "@/shared/types/features/event/event.view.types";

export type CurrentEventInfoSectionProps = {
  eventView: EventViewData | null;
  isLoading: boolean;
};
