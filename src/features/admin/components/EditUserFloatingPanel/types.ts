// EditUserFloatingPanel/types.ts
import { AppUser, AppUserStatus } from "@/shared/types/user/user.types";
import { AppRoles } from "@/shared/types/auth/userRole.types";

export interface EditUserFormValues {
  name: string;
  role: AppRoles;
  status: AppUserStatus;
}

export interface EditUserFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  user: AppUser | undefined;
  onSave: (userId: string, data: EditUserFormValues) => void | Promise<void>;
  isLoading?: boolean;
}