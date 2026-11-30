import { AcademicEvent, EventMember } from "@/shared/types/event/event.types";

export interface CollaboratorsSectionProps {
  members: EventMember[];
  currentEvent: AcademicEvent | null;
}