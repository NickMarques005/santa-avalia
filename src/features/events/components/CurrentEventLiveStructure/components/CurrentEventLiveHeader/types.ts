import { AcademicEvent } from "@/features/events/types/event.types";

export type CurrentEventLiveHeaderProps = {
  publicEvent: AcademicEvent | null;
  isLoading: boolean;
};