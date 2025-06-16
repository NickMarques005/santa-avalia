import { UserRole } from "@shared/types/auth/userRole";

export interface UserRoleSelectorProps {
    handleOptionSelection: (option: UserRole) => void;
}
