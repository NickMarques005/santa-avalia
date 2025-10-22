import { UserRole } from "@/shared/types/auth/userRole.types";

export interface UserRoleSelectorProps {
    handleOptionSelection: (option: UserRole) => void;
}
