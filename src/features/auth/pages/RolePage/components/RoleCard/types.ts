import { UserRole } from "@/types/auth/userRole";

export interface RoleCardProps {
    handleSelectRole: (option: UserRole) => void;
}
