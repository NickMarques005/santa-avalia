import { AppUser } from "@/features/user/types/user.types";

export interface MobileUserDetailsFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  user?: AppUser;
  onEdit: (user: AppUser) => void;
  onDelete: (user: AppUser) => void;
  /** Falso na conta do admin logado (não pode se mandar para a lixeira). */
  canDelete?: boolean;
  deletingId?: string | null;
}