import { AcademicEvent } from "@/shared/types/features/event/event.types";

export type CurrentEventLiveHeaderProps = {
  publicEvent: AcademicEvent | null;
  isLoading: boolean;
};