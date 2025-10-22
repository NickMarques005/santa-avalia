import { UserRole } from "@/shared/types/auth/userRole.types";

export interface SenderData {
    id: string;
    name: string;
    avatar?: string;
    role: UserRole;
}

export interface EventChatType {
  id: string;
  name: string;
  isSketch?: boolean;
}

export interface GroupChatType {
  id: string;
  name: string;
}

export interface ChatGroupMember {
  id: string;
  name: string;
  username?: string;
  role: UserRole;
  avatar?: string;
  online?: boolean;
}