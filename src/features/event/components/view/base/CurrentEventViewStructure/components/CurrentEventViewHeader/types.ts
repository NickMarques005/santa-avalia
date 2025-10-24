import { AcademicEvent } from "@/shared/types/features/event/event.types";

export type CurrentEventViewHeaderProps = {
  publicEvent: AcademicEvent | null;
  isLoading: boolean;
  onJoin: () => void;
  onLike: () => void;
  onShare: () => void;
  onSave: () => void;
};