import { AcademicEvent, EventMember } from "@/features/events/types/event.types";

export interface CollaboratorsSectionProps {
  members: EventMember[];
  currentEvent: AcademicEvent | null;
}