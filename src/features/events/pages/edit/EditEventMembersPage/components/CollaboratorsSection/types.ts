import { AcademicEvent, EventMember } from "@/shared/types/features/event/event.types";

export interface CollaboratorsSectionProps {
  members: EventMember[];
  currentEvent: AcademicEvent | null;
}