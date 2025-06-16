import { UserRole } from "@shared/types/auth/userRole";

export interface RoleCardProps {
    handleSelectRole: (option: UserRole) => void;
}
