import { UserRole } from "@shared/types/auth/userRole";

export interface SenderData {
    _id: string;
    name: string;
    avatar?: string;
    role: UserRole;
}