import { AppUser } from "@/features/user/types/user.types";

export interface MobileUserDetailsFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  user?: AppUser;
  onEdit: (user: AppUser) => void;
  onDelete: (user: AppUser) => void;
  deletingId?: string | null;
}