import { ChatGroupMember } from "@/shared/types/features/chat/chat.types";
import { EventChatGroup } from "@/shared/types/features/chat/event-group-chat.types";

export interface ChatConversationViewProps {
  group: EventChatGroup;
  members: ChatGroupMember[];
  onBack: () => void;
  canGoBack: boolean;
  onChatMembers: ChatGroupMember[];
}