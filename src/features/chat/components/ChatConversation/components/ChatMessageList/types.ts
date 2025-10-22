import { ChatMessage } from "@/shared/types/features/chat/chat-message.types";
import { ChatGroupMember } from "@/shared/types/features/chat/chat.types";

export interface ChatMessageListProps {
  messages: ChatMessage[];
  members: ChatGroupMember[];
  currentUserId: string;
  onLoadMore?: () => Promise<void>;
  isLoadingMore?: boolean;
  bottomListOffset?: string;
}
