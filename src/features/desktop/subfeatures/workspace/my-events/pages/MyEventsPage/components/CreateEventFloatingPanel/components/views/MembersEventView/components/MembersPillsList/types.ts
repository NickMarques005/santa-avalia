import { EventMember } from "@/shared/types/features/event/event.types";

export interface MembersPillsListProps {
  members: EventMember[];
  onRemove?: (id: string) => void;
  onAssignAsOrganizer?: (id: string) => void;
}