import { UserRole } from "../../auth/userRole.types";
import { ChatGroupMember } from "./chat.types";

/**
 * Representa uma mensagem dentro de um grupo de conversa.
 */
export interface ChatMessage {
  id: string;
  conversationId: string;
  authorId: string;
  authorShot: ChatGroupMember;

  content: string;
  audioUrl?: string;
  audioDuration?: string;

  isMarked?: boolean;
  readBy: string[];
  mentionedMessageId?: string;
  mentionedMessage?: MentionedMessageData;

  createdAt: string;
  updatedAt?: string;
}

/**
 * Representa uma citação a outra mensagem dentro de uma mensagem.
 */
export interface MentionedMessageData {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  content: string;
  hasAudio?: boolean;
  ownMentionedMessage?: boolean;
}

export type LastMessage = {
  id: string;
  authorId: string;
  authorShot?: ChatGroupMember;
  audioUrl?: string;
  audioDuration?: string;
  message: string;
  conversationId: string;
  conversationName: string;
  messageTime: string;
};