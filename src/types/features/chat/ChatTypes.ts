import { UserRole } from "@/types/auth/UserRoleTypes";

export interface SenderData {
    _id: string;
    name: string;
    avatar?: string;
    role: UserRole;
}