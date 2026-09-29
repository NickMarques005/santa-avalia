import { EventMember } from "@/features/events/types/event.types";

export interface MembersPillsListProps {
  members: EventMember[];
  onRemove?: (id: string) => void;
  onAssignAsOrganizer?: (id: string) => void;
  // Modo de seleção em massa — repassado para cada MemberManagementCard.
  selectionMode?: boolean;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
}
