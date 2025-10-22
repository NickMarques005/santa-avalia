import { UserRole } from "@/shared/types/auth/userRole.types";

export interface RoleCardProps {
    handleSelectRole: (option: UserRole) => void;
}
