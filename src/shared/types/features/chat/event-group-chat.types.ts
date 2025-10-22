import { UserRole } from "../../auth/userRole.types";

export interface EventChatGroup {
  id: string;
  eventId: string;
  title: string;
  description?: string;

  allowedReaderIds: string[];
  allowedWriterIds: string[];

  allowedReaderRoles: UserRole[];
  allowedWriterRoles: UserRole[];

  memberIds: string[];

  isPrivate: boolean;
  main: boolean;

  unreadCount?: number;

  createdBy: string;
  createdAt: string;
  updatedAt?: string;
}

export type PinnedChatGroup = {
  id: string;
  title: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
};
