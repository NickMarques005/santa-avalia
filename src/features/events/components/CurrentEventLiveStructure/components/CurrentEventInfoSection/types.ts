import { AcademicEvent } from "@/features/events/types/event.types";

export type CurrentEventInfoSectionProps = {
  publicEvent: AcademicEvent | null;
  isLoading: boolean;
};