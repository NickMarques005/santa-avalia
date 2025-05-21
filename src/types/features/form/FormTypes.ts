import { UserRole } from "@/types/auth/UserRoleTypes";

export interface FormInvitation {
    senderId: string;
    senderName: string;
    senderAvatar?: string;
    senderRole: UserRole;
}