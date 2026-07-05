import type { EventViewData } from "@/shared/types/features/event/event.view.types";

export type CurrentEventViewHeaderProps = {
  eventView: EventViewData | null;
  isLoading: boolean;
  onJoin: () => void;
  onLike: () => void;
  onShare: () => void;
  onSave: () => void;
};
