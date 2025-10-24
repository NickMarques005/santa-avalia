import { ChatMessage, MentionedMessageData } from "@/shared/types/features/chat/chat-message.types";
import { ChatGroupMember } from "@/shared/types/features/chat/chat.types";

export interface ChatMessageItemProps {
  message: ChatMessage;
  member?: ChatGroupMember;
  ownMessage?: boolean;
  mentionedMessage?: MentionedMessageData;
  firstOfGroup?: boolean;
  lastOfGroup?: boolean;
  singleMessage?: boolean;
  showAvatar?: boolean;
}