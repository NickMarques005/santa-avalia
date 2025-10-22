import { ChatGroupMember } from "@/shared/types/features/chat/chat.types";
import { EventChatGroup } from "@/shared/types/features/chat/event-group-chat.types";

export interface ChatConversationHeaderProps {
  group: EventChatGroup;
  members: ChatGroupMember[];
  canGoBack: boolean;
  onBack: () => void;
  onChatMembers: ChatGroupMember[];
}