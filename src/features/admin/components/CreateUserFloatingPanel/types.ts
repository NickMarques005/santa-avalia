import { AppRoles } from "@/shared/types/auth/userRole.types";

export interface CreateUserFormValues {
  name: string;
  username: string;
  email: string;
  password: string;
  role: AppRoles;
  skipVerification: boolean;
}

export interface CreateUserFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CreateUserFormValues) => Promise<void>;
  isLoading?: boolean;
}