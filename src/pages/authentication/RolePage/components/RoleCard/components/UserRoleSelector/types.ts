import { UserRole } from "@/types/auth/userRole";

export interface UserRoleSelectorProps {
    handleOptionSelection: (option: UserRole) => void;
}
