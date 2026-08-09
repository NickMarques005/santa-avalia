import type { EventViewData } from "@/features/events/types/event.view.types";

export type CurrentEventViewHeaderProps = {
  eventView: EventViewData | null;
  isLoading: boolean;
  onJoin: () => void;
  onLike: () => void;
  onShare: () => void;
  onSave: () => void;
};
