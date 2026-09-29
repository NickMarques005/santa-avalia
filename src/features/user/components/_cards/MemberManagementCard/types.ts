import { AppUser } from "@/features/user/types/user.types";

export type MemberCardAction =
  | "assign-organizer"
  | "unassign-organizer"
  | "remove";

export interface MemberManagementCardProps {
  user: AppUser;
  removable?: boolean;
  onRemove?: (id: string) => void;
  onAssignAsOrganizer?: (id: string) => void;
  onUnassignAsOrganizer?: (id: string) => void;
  showRole?: boolean;
  isOrganizer?: boolean;
  className?: string;
  allowAssign?: boolean;
  allowUnassign?: boolean;
  currentUserId?: string;
  organizerCount?: number;
  style?: React.CSSProperties;
  // Modo de seleção em massa — troca o menu de ações por um checkbox e
  // torna o card inteiro clicável para marcar/desmarcar.
  selectionMode?: boolean;
  selected?: boolean;
  onToggleSelect?: (id: string) => void;
}
