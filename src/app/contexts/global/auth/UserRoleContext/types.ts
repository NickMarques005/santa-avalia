import { UserRole } from "@/shared/types/auth/userRole.types";

export interface UserRoleContextType {
  userRole: UserRole | null;
  handleUserRole: (role: UserRole) => void;
  clearRole: () => void;
}