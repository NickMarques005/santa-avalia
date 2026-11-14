import type { AppUser } from "@/features/user/types/user.types";

export interface MembersPillsListProps {
  members: AppUser[];
  onRemove?: (id: string) => void;
  onAssignAsOrganizer?: (id: string) => void;
  // Modo de seleção em massa — repassado para cada MemberManagementCard.
  selectionMode?: boolean;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
}
