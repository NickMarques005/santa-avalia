import { AcademicEvent } from "@/shared/types/features/event/event.types";

export type CurrentEventInfoSectionProps = {
  publicEvent: AcademicEvent | null;
  isLoading: boolean;
};