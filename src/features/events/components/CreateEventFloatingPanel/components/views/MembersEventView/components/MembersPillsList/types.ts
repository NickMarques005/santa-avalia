import { EventMember } from "@/features/events/types/event.types";

export interface MembersPillsListProps {
  members: EventMember[];
  onRemove?: (id: string) => void;
  onAssignAsOrganizer?: (id: string) => void;
}